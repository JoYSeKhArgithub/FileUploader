import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, Linking, ActivityIndicator } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

interface FileItem {
  name: string;
  url: string;
}

const API_BASE = "http://10.0.2.2:3000"; // Replace with your LAN IP for real device testing

const UploadScreen = () => {
  const queryClient = useQueryClient();


  const { data: files = [], isLoading } = useQuery<FileItem[]>({
    queryKey: ["files"],
    queryFn: async () => {
      const res = await axios.get(`${API_BASE}/files`);
      return res.data;
    },
  });


  const uploadMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const res = await axios.post(`${API_BASE}/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["files"] });
    },
    onError: ()=>{
        Alert.alert("Error During Uploading")
    }
  });

  // ✅ Pick files and upload
  const pickFiles = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
        multiple: true,
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets) {
        const formData = new FormData();
        result.assets.forEach((file) => {
          formData.append("files", {
            uri: file.uri,
            name: file.name,
            type: file.mimeType || "application/octet-stream",
          } as any);
        });

        uploadMutation.mutate(formData);
      }
    } catch (error) {
      console.error("Error picking files:", error);
    }
  };

  // ✅ Open file using Linking
  const openFile = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert("Unsupported", "Cannot open this file type.");
      }
    } catch (error) {
      Alert.alert("Error", "Failed to open the file.");
    }
  };

  const getFileIcon = (name: string) => {
    if (name.endsWith(".pdf")) return { name: "file-pdf-box", color: "#E53935" };
    if (name.endsWith(".doc") || name.endsWith(".docx")) return { name: "file-word-box", color: "#1E88E5" };
    if (name.endsWith(".xls") || name.endsWith(".xlsx")) return { name: "file-excel-box", color: "#43A047" };
    if (name.endsWith(".ppt") || name.endsWith(".pptx")) return { name: "file-powerpoint-box", color: "#FB8C00" };
    if (name.match(/\.(jpg|jpeg|png|gif)$/)) return { name: "file-image", color: "#8E24AA" };
    return { name: "file", color: "#757575" };
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Upload Files</Text>

      {/* Upload Button */}
      <TouchableOpacity style={styles.button} onPress={pickFiles} disabled={uploadMutation.isPending}>
        <MaterialCommunityIcons name="upload" size={24} color="#fff" />
        <Text style={styles.buttonText}>
          {uploadMutation.isPending ? "Uploading..." : "Select Files"}
        </Text>
      </TouchableOpacity>

      {isLoading ? (
        <ActivityIndicator color="#fff" size="large" />
      ) : (
        <FlatList
          data={files}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => {
            const icon = getFileIcon(item.name);
            return (
              <TouchableOpacity style={styles.fileItem} onPress={() => openFile(item.url)}>
                <MaterialCommunityIcons
                  name={icon.name}
                  size={40}
                  color={icon.color}
                  style={{ marginRight: 10 }}
                />
                <Text style={styles.fileName}>{item.name}</Text>
              </TouchableOpacity>
            );
          }}
        />
      )}
    </View>
  );
};

export default UploadScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#333",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    marginLeft: 10,
    fontSize: 16,
  },
  fileItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1a1a1a",
    padding: 12,
    marginBottom: 10,
    borderRadius: 10,
  },
  fileName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
});

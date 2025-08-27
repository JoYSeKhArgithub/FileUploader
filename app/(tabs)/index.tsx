import { Image } from 'expo-image';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import * as DocumentPicker from 'expo-document-picker'
import { useState } from 'react';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import UploadScreen from './UploadScreen';

const queryClient = new QueryClient()

export default function HomeScreen() {
  //  const [name,setName] = useState('')
  //  const [size,setSize] = useState('')
  //  const [uri,setUri] = useState('')
  // const selectDoc = async ()=>{
  //   const response =  await DocumentPicker.getDocumentAsync({
  //     type: 'application/pdf',
  //     copyToCacheDirectory: false,
  //   })
  //   if(!response.canceled){
  //     const {name,size,uri} = response.assets[0]
  //     setName(name)
  //     setSize(size)
  //     setUri(uri)

  //   }
  //   console.log(response)
  // }


  return (
    // <View style={{flex: 1,justifyContent: 'center',alignItems: 'center'}}>
    //   <Text style={{color: '#ffffff'}} >Document Uploader</Text>
    //   <Pressable onPress={selectDoc} style={{backgroundColor: 'blue', marginTop:34,padding: 34,borderRadius: 23 }}>
    //     <Text>
    //       Upload The document
    //     </Text>
    //   </Pressable>
    //   <View>
    //     <Text style={{color: '#ffffff'}}>{name}</Text>
    //     <Text style={{color: '#ffffff'}}>{size}</Text>
    //   </View>
    // </View>
    <QueryClientProvider client={queryClient}>
      <UploadScreen/>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});

import { FlatList, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';
import { SafeAreaView } from 'react-native-safe-area-context';
import TabBar from '@/components/TabBar';
import { MotiView } from 'moti';
import { useState } from 'react';
import {ImageBackground} from 'expo-image'
import { AntDesign } from '@expo/vector-icons';

const folders = [
  { title: 'Folder 1', image: require('@/assets/images/8150248.jpg') },
  { title: 'Folder 2', image: require('@/assets/images/8113081.jpg') },
  { title: 'Folder 3', image: require('@/assets/images/sadsxxa_23.jpg') },
  { title: 'Folder 4', image: require('@/assets/images/8150248.jpg') },
  { title: 'Folder 5', image: require('@/assets/images/8113081.jpg') },
  { title: 'Folder 6', image: require('@/assets/images/sadsxxa_23.jpg') },
  { title: 'Folder 7', image: require('@/assets/images/8150248.jpg') },
  { title: 'Folder 8', image: require('@/assets/images/8113081.jpg') },
  { title: 'Folder 9', image: require('@/assets/images/sadsxxa_23.jpg') },
  { title: 'Folder 10', image: require('@/assets/images/8150248.jpg') },
  { title: 'Folder 11', image: require('@/assets/images/8113081.jpg') },
  { title: 'Folder 12', image: require('@/assets/images/sadsxxa_23.jpg') },
  { title: 'Folder 13', image: require('@/assets/images/8150248.jpg') },
  { title: 'Folder 14', image: require('@/assets/images/8113081.jpg') },
  { title: 'Folder 15', image: require('@/assets/images/sadsxxa_23.jpg') },
  { title: 'Folder 16', image: require('@/assets/images/8150248.jpg') },
  { title: 'Folder 17', image: require('@/assets/images/8113081.jpg') },
  { title: 'Folder 18', image: require('@/assets/images/sadsxxa_23.jpg') },
  { title: 'Folder 19', image: require('@/assets/images/8150248.jpg') },
  { title: 'Folder 20', image: require('@/assets/images/8113081.jpg') },
];

export default function TabOneScreen() {
  const [scale, setScale] = useState(false);
  return (
    <View style={styles.container}>
      <View style={{backgroundColor: '#fff', width: '100%', height: 50, borderRadius: 60, alignItems: 'center', flexDirection: 'row', gap: 10, paddingHorizontal: 16}}>
        <AntDesign name="search1" size={24} color="black" />
        <TextInput style={{flex: 1, fontSize: 16}} placeholder='Search...' />
      </View>
      <FlatList
        onEndReached={() => {
          // Load more data or perform any action when the end is reached
        }}
        // data={Array.from({ length: 20 }, (_, i) => ({
        //   title: `Item ${i + 1}`,
        //   image: [
        //     require('@/assets/images/8150248.jpg'),
        //     require('@/assets/images/8113081.jpg'),
        //     require('@/assets/images/sadsxxa_23.jpg')
        //   ][i % 3], // Cycle through 5 different images
        // }))}
        data={folders}
        keyExtractor={(item) => item.title}
        contentContainerStyle={{ gap: 16, paddingTop: 32, paddingBottom: 75 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => setScale(!scale)}
          >
          <MotiView animate={{scaleX: scale ? 0.5 : 1}}  style={{ height: 150, borderRadius: 12}}>
            <ImageBackground source={item.image} style={{ width: '100%', height: 150, borderRadius: 12, overflow: 'hidden' }} imageStyle={{ borderRadius: 12 }}>
              <View style={{ position: 'absolute', top: 16, left: 16, borderRadius: 16, backgroundColor: 'rgba(0, 0, 0, 0.4)', padding: 8 }}>
                <Text style={styles.title}>{item.title}</Text>
              </View>
          </ImageBackground>
          </MotiView>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});

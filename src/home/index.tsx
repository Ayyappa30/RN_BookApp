import {
  Button,
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Home = () => {
  // state
  const [data, setData] = useState<any>([]);
  const [filterData, setFilteredData] = useState<any>('');
  const [page, setPage] = useState<any>(1);
  const [loading, setLoading] = useState<any>(false);
  const [isOnline, setIsOnline] = useState<any>(false);
  const [saveData, setSaveData] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const [favBooks, setFavBooks] = useState([]);

  useEffect(() => {
    fetchData();

    const unSub = NetInfo.addEventListener(state => {
      setIsOnline(state.isConnected);
      if (state.isConnected) {
        syncData();
      }
    });
    return () => unSub();
  }, []);

  const syncData = async () => {
    try {
      const offlineData = await AsyncStorage.getItem('favBooks');
      if (offlineData) {
        const parsed = JSON.parse(offlineData);
        for (let item of parsed) {
          const updatedData = await fetch(
            'https://68c1769e98c818a6940200d7.mockapi.io/BookApp',
            {
              method: 'POST',
              headers: { 'Content-type': 'application/json' },
              body: JSON.stringify({ ...item }),
            },
          );
          if (updatedData) {
            fetchData();
          }
        }
      }
    } catch (err) {}
  };

 const fetchData = async () => {
  setLoading(true);
  try {
    const response = await fetch(
      'https://68c1769e98c818a6940200d7.mockapi.io/BookApp',
      { method: 'GET' }
    );
    const result = await response.json();
    console.log('result', result);

    // save latest data
    await AsyncStorage.setItem('getBooks', JSON.stringify(result));
    setData(result);

  } catch (err) {
    console.log("Network error, loading offline data:", err.message);
    // ⬇️ load cached data
    const offlineData = await AsyncStorage.getItem('getBooks');
    if (offlineData) {
      setData(JSON.parse(offlineData));
    }
  } finally {
    setLoading(false);
  }
};


  const handleFav = id => {
    const updatedList = data.map(item => {
      return item.id === id ? { ...item, favourites: !item.favourites } : item;
    });
    setData(updatedList);
    AsyncStorage.setItem('getBooks', JSON.stringify(updatedList));
    favouratBookList();
  };

  const renderItem = (item: any) => {
    return (
      <View style={styles.item}>
        <Image
          source={{ uri: item.bookImage }}
          style={{ width: 100, height: 100 }}
          resizeMode="contain"
        />
        <TouchableOpacity
          style={{ flex: 1, justifyContent: 'center', marginLeft: 20 }}
        >
          <Text>{item.BookTitle}</Text>
        </TouchableOpacity>
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          <TouchableOpacity
            onPress={() => handleFav(item.id)}
            style={{
              width: 40,
              height: 30,
              backgroundColor: item.favourites ? 'green' : 'red',
              borderRadius: 10,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text>Fav</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const handleloadMore = () => {
    if (loading) return null;
    setPage(prev => prev + 1);
  };

  useEffect(() => {
    favouratBookList();
  }, [favBooks]);

  const favouratBookList = async () => {
    const favBooks = data.filter((item: any) => item.favourites);
    console.log('favBook', favBooks);
    await AsyncStorage.setItem('favBooks', JSON.stringify(favBooks));

    const resultFav = await AsyncStorage.getItem('favBooks');
    if (resultFav) {
      setFavBooks(JSON.parse(resultFav));
    }
  };

  const handleSearch = () => {
    try {
      if (filterData.trim() === '') {
        fetchData();
      }

      const searchFilteredData = data.filter((item: any) => {
        return item.BookTitle?.toLowerCase().includes(filterData.toLowerCase());
      });

      console.log('searchFilteredData', searchFilteredData);
      setData(searchFilteredData);
      setFilteredData('');
    } catch (err) {}
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{}}>
        <Text style={styles?.title}>Book Store</Text>
        <View style={styles?.inputContainer}>
          <TextInput
            value={filterData}
            onChangeText={setFilteredData}
            placeholder="Search your books..."
            style={styles.searchbox}
          />
          <Button title="search" onPress={() => handleSearch()} />
        </View>

        <View>
          <Text style={{ marginTop: 20,fontSize:20 }}>My Favorites</Text>
          <FlatList
            data={favBooks}
            keyExtractor={(item: any, index) => item.id}
            horizontal
            renderItem={({ item }) => (
              <View style={{ marginTop: 10 }}>
                <Image
                  source={{ uri: item.bookImage }}
                  style={{ width: 100, height: 100 }}
                  resizeMode="contain"
                />
                <TouchableOpacity style={{justifyContent:"center",alignItems:"center"}}>
                  <Text>{item.BookTitle}</Text>
                </TouchableOpacity>
              </View>
            )}
            onEndReached={handleloadMore}
            onEndReachedThreshold={0.5}
          />
        </View>

       
      </View>
       <View style={{ flex: 1 }}>
          <FlatList
            data={data}
            keyExtractor={(item, index) =>
              item.id ? String(item.id) : String(index)
            }
            renderItem={({ item }) => renderItem(item)}
            onEndReached={handleloadMore}
            onEndReachedThreshold={0.5}
          />
        </View>
      {/* <View style={styles?.favContainer}>
        <TouchableOpacity
          style={styles?.favButton}
          onPress={() => setIsVisible(!isVisible)}
        >
          <Text style={{ color: '#FFF' }}>Fav</Text>
        </TouchableOpacity>
      </View> */}

      <Modal
        visible={isVisible}
        onRequestClose={() => {
          setIsVisible(prev => !prev);
        }}
        style={{ flex: 1 }}
      >
        <Button title="back" onPress={() => setIsVisible(!isVisible)} />
      </Modal>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
  },
  item: {
    marginTop: 10,
    flexDirection: 'row',
  },
  searchbox: {
    flex: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    borderColor: 'grey',
    borderWidth: 1,
    borderRadius: 10,
  },
  favContainer: {
    position: 'absolute',
    bottom: 10,
    right: 10,
  },
  favButton: {
    width: 60,
    height: 60,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'tomato',
  },
});

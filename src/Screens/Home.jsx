import {
  Image,
  StyleSheet,
  TextInput,
  View,
  TouchableOpacity,
  Text,
  FlatList,
  ActivityIndicator
} from 'react-native'
import React, { useEffect, useState } from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native'
import Color from '../styles/Colors'
import FontSizes from '../styles/FontSizes'
// import fetchProducts from '../Api/GetApi'
import axios from 'axios'
const Home = () => {

  const Navigation = useNavigation()

  const ProfilePicture = require('../Assets/profilePicture.png')
  const LeftIcon = require('../Assets/leftIcon.png')
  const mike = require('../Assets/mike.png')
  const filterIcon = require('../Assets/filterIcon.png')
  const sortIcon = require('../Assets/sortIcon.png')
  const StylishLogo = require('../Assets/StylishLogo.png')
  const FirstImg = require('../Assets/ImageOne.png')
  const SecondImg = require('../Assets/ImageTwo.png')
  const ThirdImg = require('../Assets/ImageThree.png')
  const FourthImg = require('../Assets/ImageFour.png')
  const FifthImg = require('../Assets/ImageFive.png')

  // State
  const [products, setProducts] = useState([])
  // const [searchProduct, setSearchProduct] = useState('')
  // const [FilteredData, setFilteredData] = useState([])
  const [loading, setLoading] = useState(true)

  // Search Function

  // const handleSearch = (query) => {
  //   setSearchProduct(query)

  //   const filtered = products.filter(item =>
  //     item.title?.toLowerCase().includes(query.toLowerCase())
  //   )

  //   setFilteredData(filtered)
  // }

  // Fetch API
 const getData = async () => {
      try {
        setLoading(true)
        // console.log('API RESULT Start')
        const result =  await axios.get(
          'https://69afc347c63dd197feba11b5.mockapi.io/users'
        );
        // console.log(data, 'API RESULT')
     

        setProducts(result.data)
      } catch (error) {
        console.log('Error ', error)
      } finally {
        setLoading(false)
      }
    }
  useEffect(() => {
    getData()
  }, [])

  // useEffect(()=>{
  //   setProducts([
  //     {
  //       id:1, title:'test', price:100
  //     }
  //   ])
  // })

  // Product Card
  const renderProducts = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.cart}
        onPress={() => Navigation.navigate('ShopPage',{selctedProduct:item})}
      >
        <Image
          source={{ uri: item.image }}
          style={styles.productImage}
        />

        <Text numberOfLines={1} style={styles.title}>
          {item.title}
        </Text>

        <Text numberOfLines={2} style={styles.description}>
          {item.description}
        </Text>

        <Text style={styles.price}>₹ {item.price}</Text>

        <Text style={styles.rating}>
          ⭐ {item.rating?.rate} ({item.rating?.count})
        </Text>
      </TouchableOpacity>
    )
  }

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.headerContent}>
        <TouchableOpacity>
          <Image source={ProfilePicture} style={styles.profileImg} />
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={StylishLogo} />
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={LeftIcon} style={styles.LeftIconImg} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.subContainer}>
        <TextInput
          style={styles.SearchInput}
          placeholder="Search Products"
          // value={searchProduct}
          // onChangeText={handleSearch}
        />

        <Ionicons
          name="search-outline"
          size={20}
          style={styles.searchIcon}
        />

        <TouchableOpacity>
          <Image source={mike} style={styles.mike} />
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <View style={styles.Home}>
        <Text style={styles.heading}>All Featured</Text>

        <TouchableOpacity style={{ position: 'absolute', top: -13, right: 90, height:24, width:67, flexWrap:'wrap', backgroundColor:'#FFFFFF', borderRadius:6, elevation:2 }}>
          <Text>sort</Text>
          <Image source={sortIcon} style={{marginTop:4, marginLeft:16}} />
        </TouchableOpacity>

        <TouchableOpacity style={{ position: 'absolute', top: -13, right: 10 , height:24, width:61, flexWrap:'wrap', backgroundColor:'#FFFFFF',borderRadius:6,elevation:2}}>
                    <Text>filter</Text>

          <Image source={filterIcon} style={{marginTop:4, marginLeft:16}}/>
        </TouchableOpacity>
      </View>

      <View style={styles.categoryContainer}>
        <TouchableOpacity>
          <Image source={FirstImg} />
          <Text style={styles.categoryTxt}>Beauty</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={SecondImg} />
          <Text style={styles.categoryTxt}>Fashion</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={ThirdImg} />
          <Text style={styles.categoryTxt}>Kids</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={FourthImg} />
          <Text style={styles.categoryTxt}>Mens</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={FifthImg} />
          <Text style={styles.categoryTxt}>Womens</Text>
        </TouchableOpacity>
      </View>

      {/* Product List */}
      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={ products}
          renderItem={renderProducts}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginBottom: 270
  },

  headerContent: {
    height: 56,
    flexDirection: 'row-reverse',
    marginTop: 35,
    justifyContent: 'space-between',
    paddingHorizontal: 16
  },

  profileImg: {
    height: 40,
    width: 40
  },

  LeftIconImg: {
    height: 40,
    width: 40
  },

  subContainer: {
    marginTop: 16,
    alignItems: 'center'
  },

  SearchInput: {
    
    height: 40,
    width: '90%',
    borderRadius: 6,
    paddingLeft: 40,
    backgroundColor:'#FFFFFF',
    elevation:1,

  },

  searchIcon: {
    position: 'absolute',
    left: 30,
    top: 10
  },

  mike: {
    position: 'absolute',
    right: -150,
    top: -31
  },

  Home: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    marginTop: 20,
    marginLeft: 22,
    justifyContent: 'space-between',
    width:332,
    height:24,
    marginRight:22

  },

  heading: {
    fontSize: FontSizes.M,
    fontWeight: '600',
    color: '#000',
    position:'absolute',
    top:-13
    
  },

  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    height:87,
    width:439,
    marginTop: 20,
    elevation: 2,
  marginLeft:31
  },

  categoryTxt: {
    marginLeft: 5
  },

  cart: {
    marginTop: 20,
    flex: 1,
    marginLeft: 10,
    marginRight: 10,
    borderRadius: 8,
    padding: 5,
    backgroundColor: '#fff',
    elevation: 2,
  },

  productImage: {
    height: 120,
    width: '100%',
    resizeMode: 'contain'
  },

  title: {
    fontSize: 12,
    marginTop: 10,
    fontWeight: '800'
  },

  price: {
    fontWeight: 'bold',
    marginTop: 5
  },

  rating: {
    marginTop: 10
  },

  description: {
    marginTop: 5
  }
})
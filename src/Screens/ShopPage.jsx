import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Margins from '../styles/margin';
import Color from '../styles/Colors';
// import fetchProducts from '../Api/GetApi'

const ShopPage = ({ route }) => {

  const Navigation = useNavigation()
  const { selctedProduct } = route.params;

  const vip = require('../Assets/vip.png')
  const nearestStore = require('../Assets/nearestStore.png')
  const returnPloicy = require('../Assets/returnPloicy.png')
  const BackArrow = require('../Assets/BackArrow.png')
  const cartImg = require('../Assets/cartImg.png')

  const goToMart = require('../Assets/goToMart.png')
  return (
    <View style={styles.WishListContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={()=>Navigation.goBack()}>
          <Image source={BackArrow} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.cartImage}>
          <Image source={cartImg}/>

        </TouchableOpacity>


      </View>
      <View>
        <Image
          source={{ uri: selctedProduct.image }}
          style={styles.productImage} />
      </View>


      <View style={styles.productDetails}>

        <View>
          <Text style={{ fontSize: 16, fontWeight: 600 }}> {selctedProduct.title}</Text>

          <Text numberOfLines={1} style={{ marginTop: 6 }}>
            ⭐ {selctedProduct.rating?.rate} ({selctedProduct.rating?.count})
          </Text>

          <Text style={{ marginTop: 6 }}>₹ {selctedProduct.price}</Text>
          <Text style={{ marginTop: 6, height: 96 }} >{selctedProduct.description}...</Text>

        </View>
        <View style={styles.bottomImg}>
          <Image source={nearestStore} />
          <Image source={vip} />
          <Image source={returnPloicy} />
        </View>



      </View>
      <TouchableOpacity style={{ marginTop: 12 }} onPress={() => Navigation.navigate('PlaceOrder', { selctedProduct: selctedProduct })}>
        <Image source={goToMart} />
      </TouchableOpacity>
      <View>

      </View>


    </View>


  );
};

export default ShopPage;

const styles = StyleSheet.create({
  header: {
    height: 75,
    width: 356,
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Margins.FourFourMargin,
    marginLeft: Margins.smallerOne,
    backgroundColor: Color.backGroundColor,
  },

  cartImage: {
    marginLeft: Margins.smallest
  },

  sizeWrapper: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    gap: 7,
    height: 32,
    width: 288,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sizes: {
    height: 32,
    width: 51,
    borderRadius: 4,
    borderWidth: 1.5,
    backgroundColor: '#FA7189',
    borderBlockColor: '#FA7189',
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  productDetails: {
    height: 198,
    width: 343,
    marginTop: 30,
    backgroundColor: '#FFFFFF'


  },
  bottomImg: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    position: 'absolute',
    bottom: 0,
    gap: 4
  },
  WishListContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  productImage: {
    height: 213,
    width: 343,
    marginTop: 16,
    resizeMode: 'contain'
  }
});

import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import Color from '../styles/Colors'
import Margins from '../styles/margin'
import { useNavigation } from '@react-navigation/native'
const PlaceOrder = ({ route }) => {
  const { selctedProduct } = route.params;

  const Navigation = useNavigation()

  const Favorite = require('../Assets/favorite.png')
  const BackArrow = require('../Assets/BackArrow.png')
  const coupon = require('../Assets/coupon.png')
  const ProdeedPayment = require('../Assets/ProdeedPayment.png')
  const BelowLines = require('../Assets/Below Lines.png')
  return (

    <View styale={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={()=>Navigation.goBack()}>
          <Image source={BackArrow} />
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={Favorite} style={styles.favImg} />
        </TouchableOpacity>
      </View>

      <View style={styles.product}>
        <Image source={{ uri: selctedProduct.image }}
          style={styles.productImage} />
        <View style={styles.textProduct}>
          <Text style={styles.categoryOfProduct}>{selctedProduct.category}</Text>
          <Text style={styles.titleOfProduct}>{selctedProduct.title}</Text>
          <View style={{ marginTop: 8, flexWrap: 'wrap', flexDirection: 'row' }}>
            <View style={styles.size}><Text>Sizes</Text></View>
            <View style={styles.Qty}><Text>Qty</Text></View>
          </View>
          <Text style={styles.delBy}>Delivery by</Text>
        </View>
      </View >

      <View style={styles.Coupan}>

        <Image source={coupon} style={styles.ImgCpn} />
        <Text style={styles.applyCpn}>Apply Coupons</Text>
        <Text style={styles.select}>Select</Text>

        <Image source={BelowLines} style={styles.belowLineFirst} width={340} />

        <View>
            <Text style={styles.orderDetaisls}>Order Payment Datails</Text>
            <Text style={styles.orderAmnt}>Order Amounts                                           {selctedProduct.price}</Text>
            <View style={styles.convienceKnow}>

            <Text>Convenience</Text>
            <Text style={styles.knowMore}>Know More</Text>
            <Text style={styles.applyCoupan}>Apply Coupon</Text>

          </View>
          <View style={{ flexWrap: 'wrap', flexDirection: 'row' }}>
            <Text style={styles.freeDil}>Delivery Free</Text>
            <Text style={styles.free}>Free</Text>
          </View>
          <Image source={BelowLines} style={styles.belowLine} width={340} />

          <View style={styles.orderTotalBlock}>
            <Text style={styles.OrderTotal}>Order Total                                            {selctedProduct.price}</Text>
            <Text style={styles.Emi}>EMI  Available </Text>
            <Text style={styles.details}>Details</Text>
          </View>

        </View>
      </View>
      <View style={styles.paymentBlock}>
        <Text style={{ marginTop: 30, fontSize: 16, fontWeight: 600, marginLeft: 5 }}>₹{selctedProduct.price}</Text>
        <Text style={styles.viewDetails}>View Details</Text>
        <Image source={ProdeedPayment} style={styles.payment} />
      </View>

    </View>
  )
}

export default PlaceOrder

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 852,
    backgroundColor: Color.backGroundColor
  },


  headerContainer: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Margins.smallMargin,
    height: 24,
    width: 341.79,
    marginLeft: Margins.smallerOne,

    backgroundColor: Color.backGroundColor,
  },
  productImage: {
    height: 153,
    width: 123,
    resizeMode: 'contain'
  },
  textProduct: {
    height: 130,
    width: 188,
    marginLeft: 21,
    marginTop: 7
  },
  categoryOfProduct: {
    fontSize: 16,
    fontWeight: 600,
    marginTop: 8
  },

  titleOfProduct: {
    fontSize: 13,
    fontWeight: 400
  },
  size: {
    height: 25,
    width: 86,
    backgroundColor: Color.sizeQuantityBg
  },
  Qty: {
    height: 25,
    width: 86,
    backgroundColor: Color.sizeQuantityBg,
    marginLeft: 12
  },
  delBy: {
    marginTop: 12
  },
  favImg: {
    marginLeft: Margins.smallest
  },
  select: {
    marginLeft: Margins.marginOneThirty,
    color: Color.buttonColor,

  },
  belowLineFirst: {
    marginTop: Margins.extraSmallMargin,
    marginBottom: Margins.extraSmallMargin
  },
  orderDetaisls: {
    fontSize: 17,
    fontWeight: 500
  },
  orderAmnt: {
    marginTop: Margins.marginTwoSix,
    fontSize: 16
  },
  convienceKnow: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    height: 20,
    width: 358,
    marginTop: Margins.verSmallMargin
  },

  applyCoupan: {
    color: Color.buttonColor,
    fontSize: 12,
    fontWeight: 600, marginLeft: 80
  },
  product: {
    height: 153,
    width: 332,
    borderWidth: 1,
    borderColor: 'white',
    marginHorizontal: 'auto',
    marginTop: Margins.smallthreeSeven,
    backgroundColor: Color.backGroundColor,
    flexWrap: 'wrap',

  },
  Coupan: {
    backgroundColor: Color.backGroundColor,
    borderWidth: 1,
    width: 342,
    height: 358,
    borderBlockEndColor: Color.backGroundColor,
    borderBlockStartColor: Color.backGroundColor,
    borderLeftColor: Color.backGroundColor,
    borderRightColor: Color.backGroundColor,

    marginHorizontal: 'auto',
    marginTop: Margins.extraSmallMargin,
    flexWrap: 'wrap',
    flexDirection: 'row',
  },
  ImgCpn: {
    marginLeft: 10
  },
  applyCpn: {
    marginLeft: Margins.smallTen,
  },

  knowMore: {
    color: Color.buttonColor,
    marginLeft: Margins.smallMarginTwenty,
    fontWeight: '600'
  },
  freeDil: {
    marginTop: Margins.verSmallMargin
  },
  free: {
    fontSize: 14,
    color: Color.buttonColor,
    fontWeight: 600,
    marginLeft: 218,
    marginTop: 12
  },
  belowLine: {
    marginTop: Margins.marginThirtFiveHalf
  },
  orderTotalBlock: {
    height: 51,
    width: 353
  },
  OrderTotal: {
    fontSize: 17,
    fontWeight: '500',
    marginTop: Margins.smallMarginTwenty
  },
  details: {
    fontSize: 12,

    color: Color.buttonColor,
    position: 'absolute',
    left: 120,
    bottom: -22,
    fontWeight: 600
  },
  Emi: {
    fontSize: 16,
    fontWeight: 400,
    marginTop: Margins.verSmallMargin
  },
  paymentBlock: {
    borderWidth: 1,
    width: 393,
    height: 146,
    borderColor: Color.borderColor,
    marginHorizontal: 'auto',
    marginTop: Margins.FourFourMargin,
    borderRadius: 24,
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    backgroundColor: Color.blockColor,

  },
  viewDetails: {
    marginTop: 50,
    left: 22,
    position: 'absolute'
  },

  payment: {
    marginTop: Margins.smallest
  }

})
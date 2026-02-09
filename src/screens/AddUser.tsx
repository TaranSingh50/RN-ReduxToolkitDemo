import {View, TextInput, TouchableOpacity, Text, Alert} from 'react-native';
import React, {useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {addUser, updateUser} from '../redux/UserSlice';
import {useNavigation, useRoute} from '@react-navigation/native';

const AddUser = () => {
  // Creating references for the TextInput fields
  const inputEmail = useRef(null);
  const inputMobile = useRef(null);
  const inputAddress = useRef(null);

  const route = useRoute();

  const [name, setName] = useState(
    route.params.type == 'edit' ? route.params.data.name : '',
  );
  const [email, setEmail] = useState(
    route.params.type == 'edit' ? route.params.data.email : '',
  );
  const [mobile, setMobile] = useState(
    route.params.type == 'edit' ? route.params.data.mobile : '',
  );
  const [address, setAddress] = useState(
    route.params.type == 'edit' ? route.params.data.address : '',
  );

  const navigation = useNavigation();

  // To call actions in slice
  const dispach = useDispatch();

  const validate = () => {
    let valid = true;

    if (name == '') {
      valid = false;
    }
    if (email == '') {
      valid = false;
    }
    if (mobile == '') {
      valid = false;
    }
    if (address == '') {
      valid = false;
    }

    return valid;
  };

  return (
    <View style={{flex: 1}}>
      <TextInput
        placeholder="Enter User Name"
        value={name}
        onChangeText={text => setName(text)}
        returnKeyType="next"
        onSubmitEditing={() => inputEmail.current.focus()} // Move to input
        style={{
          width: '90%',
          height: 50,
          borderWidth: 1,
          borderColor: '#000',
          borderRadius: 8,
          backgroundColor: 'white',
          alignSelf: 'center',
          marginTop: 40,
          paddingLeft: 10,
          color: '#000',
        }}
      />
      <TextInput
        placeholder="Enter User Email"
        value={email}
        onChangeText={text => setEmail(text)}
        ref={inputEmail}
        returnKeyType="next"
        onSubmitEditing={() => inputMobile.current.focus()} // Move to input
        style={{
          width: '90%',
          height: 50,
          borderWidth: 1,
          borderColor: '#000',
          borderRadius: 8,
          backgroundColor: 'white',
          alignSelf: 'center',
          marginTop: 40,
          paddingLeft: 10,
          color: '#000',
        }}
        keyboardType="email-address"
      />
      <TextInput
        placeholder="Enter User Mobile"
        value={mobile}
        onChangeText={text => setMobile(text)}
        ref={inputMobile}
        returnKeyType="next"
        onSubmitEditing={() => inputAddress.current.focus()} // Move to input
        style={{
          width: '90%',
          height: 50,
          borderWidth: 1,
          borderColor: '#000',
          borderRadius: 8,
          backgroundColor: 'white',
          alignSelf: 'center',
          marginTop: 40,
          paddingLeft: 10,
          color: '#000',
        }}
        keyboardType="number-pad"
        maxLength={10}
      />
      <TextInput
        placeholder="Enter User Address"
        value={address}
        ref={inputAddress}
        returnKeyType="done"
        onChangeText={text => setAddress(text)}
        style={{
          width: '90%',
          height: 50,
          borderWidth: 1,
          borderColor: '#000',
          borderRadius: 8,
          backgroundColor: 'white',
          alignSelf: 'center',
          marginTop: 40,
          paddingLeft: 10,
          color: '#000',
        }}
      />

      <TouchableOpacity
        style={{
          width: '90%',
          height: 50,
          backgroundColor: 'black',
          alignSelf: 'center',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 60,
          borderRadius: 8,
        }}
        onPress={() => {
          if (validate()) {
            if (route.params.type == 'edit') {
              dispach(
                updateUser({
                  name: name,
                  email: email,
                  mobile: mobile,
                  address: address,
                  index: route.params.index,
                }),
              );
            } else {
              dispach(addUser({name, email, mobile, address}));
            }
            navigation.goBack();
          } else {
            Alert.alert('Please fill correct data.');
          }
        }}>
        <Text style={{color: 'white', fontSize: 16}}>Save</Text>
      </TouchableOpacity>
    </View>
  );
};

export default AddUser;

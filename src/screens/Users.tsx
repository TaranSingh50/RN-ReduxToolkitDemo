import {View, Text, TouchableOpacity, FlatList} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {deleteUser} from '../redux/UserSlice';

const Users = () => {
  const navigation = useNavigation();

  // to read data from store
  const users = useSelector(state => state.user);
  // To call actions in slice
  const dispach = useDispatch();

  console.log(users);
  return (
    <View style={{flex: 1}}>
      <FlatList
        data={users.data}
        renderItem={({item, index}) => {
          return (
            <View
              style={{
                width: '90%',
                borderWidth: 1,
                alignSelf: 'center',
                marginTop: 20,
                borderRadius: 10,
                backgroundColor: 'white',
                padding: 10,
                justifyContent: 'space-between',
                flexDirection: 'row',
              }}>
              <View>
                <Text>{'Name: ' + item.name}</Text>
                <Text>{'Email: ' + item.email}</Text>
                <Text>{'Mobile: ' + item.mobile}</Text>
                <Text>{'Address: ' + item.address}</Text>
              </View>
              <View style={{marginRight: 10}}>
                <Text
                  style={{
                    padding: 5,
                    borderRadius: 4,
                    borderWidth: 1,
                    borderColor: 'lightgrey',
                    backgroundColor: 'lightgrey',
                    textAlign: 'center',
                  }}
                  onPress={() => {
                    navigation.navigate('AddUser', {
                      type: 'edit',
                      data: item,
                      index: index,
                    });
                  }}>
                  Edit
                </Text>
                <Text
                  style={{
                    padding: 5,
                    borderRadius: 4,
                    marginTop: 10,
                    borderWidth: 1,
                    borderColor: 'red',
                    backgroundColor: 'red',
                    color: 'white',
                    textAlign: 'center',
                  }}
                  onPress={() => {
                    dispach(deleteUser(index));
                  }}>
                  Delete
                </Text>
              </View>
            </View>
          );
        }}
      />
      <TouchableOpacity
        activeOpacity={1} // To disable ripple effect
        style={{
          width: '100%',
          height: 60,
          position: 'absolute',
          bottom: 0,
          backgroundColor: '#000',
          justifyContent: 'center',
          alignItems: 'center',
        }}
        onPress={() => {
          navigation.navigate('AddUser', {type: 'add'});
        }}>
        <Text style={{color: '#fff', fontSize: 16}}>Add New User</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Users;

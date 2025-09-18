import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const OtpScreen = () => {
  const [otp, setOtp] = useState(new Array(6).fill(''));

  const textInputref = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    textInputref.current[0]?.focus();
  }, []);

  const handleChange = (value: any, index: number) => {
    if (/^\d$/.test(value) || value === '') {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        textInputref.current[index + 1]?.focus();
      } else if (!value && index > 0) {
        textInputref.current[index - 1]?.focus();
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace') {
      if (otp[index]) {
        // If current box has value, just clear it
        const newOtp = [...otp];
        newOtp[index] = '';
        setOtp(newOtp);
      } else if (index > 0) {
        // If already empty, move focus back
        textInputref.current[index - 1]?.focus();
      }
    }
  };

  return (
    <SafeAreaView style={{flex:1}}>
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.paragraph}>Enter OTP</Text>
      <Text style={{ textAlign: 'center' }}>
        We Have sent you an Otp on phone number.
      </Text>
      <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
        {otp.map((value, index) => {
          return (
            <TextInput
              key={index}
              //   ref={ref => (textInputref.current[index] = ref)}
              style={{
                borderColor: 'black',
                borderWidth: 1,
                borderRadius: 8,
                width: 20,
                margin: 10,
              }}
              value={value}
              onChangeText={value => handleChange(value, index)}
              onKeyPress={e => handleKeyPress(e, index)}
              maxLength={1}
              keyboardType="number-pad"
            />
          );
        })}
      </View>
      <Text style={styles.paragraph}>Enter OTP</Text>
      <Text style={{ textAlign: 'center' }}>
        We Have sent you an Otp on phone number.
      </Text>
      <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
        {otp.map((value, index) => {
          return (
            <TextInput
              key={index}
              //   ref={ref => (textInputref.current[index] = ref)}
              style={{
                borderColor: 'black',
                borderWidth: 1,
                borderRadius: 8,
                width: 20,
                margin: 10,
              }}
              value={value}
              onChangeText={value => handleChange(value, index)}
              onKeyPress={e => handleKeyPress(e, index)}
              maxLength={1}
              keyboardType="number-pad"
            />
          );
        })}
      </View>
      <Text style={styles.paragraph}>Enter OTP</Text>
      <Text style={{ textAlign: 'center' }}>
        We Have sent you an Otp on phone number.
      </Text>
      <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
        {otp.map((value, index) => {
          return (
            <TextInput
              key={index}
              //   ref={ref => (textInputref.current[index] = ref)}
              style={{
                borderColor: 'black',
                borderWidth: 1,
                borderRadius: 8,
                width: 20,
                margin: 10,
              }}
              value={value}
              onChangeText={value => handleChange(value, index)}
              onKeyPress={e => handleKeyPress(e, index)}
              maxLength={1}
              keyboardType="number-pad"
            />
          );
        })}
      </View>
    </ScrollView>
    </SafeAreaView>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    justifyContent: 'center',
    // alignItems:"center",
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  paragraph: {
    margin: 10,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

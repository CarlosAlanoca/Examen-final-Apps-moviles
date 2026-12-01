import { StyleSheet, Text, View } from 'react-native';

export default function ContactUsPage() {
  return (
    <View style={styles.container}>
      <Text>Contact Us</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
});

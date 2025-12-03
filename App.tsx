import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  TextInput,
  Button,
  Text,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
// import NativeFuctions from './specs/NativeFuctions';
import NativeCppFunctions from './specs/NativeCppFunctions';
import { useState } from 'react';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const [resTxt, setResTxt] = useState('');
  const [val, setVal] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.txt}>Native Module Example</Text>
      <TextInput
        style={styles.input}
        placeholder="Hello Message"
        value={val}
        onChangeText={setVal}
      />
      {/* <Button
        title="发送到 Native"
        onPress={() => {
          const result = NativeFuctions.hello(val);
          console.log('Result from Native:', result);
          setResTxt(result);
        }}
      /> */}
      <Button
        title="发送到 NativeCpp"
        onPress={() => {
          const result = NativeCppFunctions.helloCpp(val);
          console.log('Result from NativeCpp:', result);
          setResTxt(result);
        }}
      />
      <Text style={styles.txt}>Response: </Text>
      <Text style={styles.txt}>{resTxt}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 12,
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    width: '80%',
    marginBottom: 12,
    paddingHorizontal: 8,
    color: 'white',
  },
  txt: {
    color: 'white',
    fontSize: 20,
    margin: 12,
  }
});

export default App;

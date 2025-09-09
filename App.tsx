import {SafeAreaView, StyleSheet, Text, View} from 'react-native';

import Colors from '@src/styles/Colors';
import Navigator from '@src/navigation/Navigator';

const App = (): JSX.Element => {
  return (
    <SafeAreaView style={styles.safeAreaView}>
      <Navigator />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    backgroundColor: Colors.white,
  },
});

export default App;

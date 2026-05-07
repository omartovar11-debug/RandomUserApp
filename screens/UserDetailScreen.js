
import {
    Image,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function UserDetailScreen({ route }) {
  const { user } = route.params;

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: user.picture.large }}
        style={styles.image}
      />

      <Text style={styles.name}>
        {user.name.first} {user.name.last}
      </Text>

      <Text style={styles.info}>
        Email: {user.email}
      </Text>

      <Text style={styles.info}>
        Phone: {user.phone}
      </Text>

      <Text style={styles.info}>
        Country: {user.location.country}
      </Text>

      <Text style={styles.info}>
        City: {user.location.city}
      </Text>

      <Text style={styles.info}>
        Age: {user.dob.age}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
  },
  info: {
    fontSize: 18,
    marginBottom: 10,
  },
});
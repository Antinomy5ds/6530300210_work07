import { StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export const common = StyleSheet.create({
  container: { flex: 1 },
  background: { flex: 1, width, height },
  centerBox: { flex: 1, justifyContent: "center", alignItems: "center" },
  whiteBox: {
    backgroundColor: "white",
    width: "90%",
    borderTopLeftRadius: 20,
    borderBottomRightRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    gap: 10,
  },
  logo: { width: "40%", aspectRatio: 1 },
  header: { fontSize: 40, fontWeight: "700", marginBottom: 8 }, 
  button: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
    backgroundColor: "#2f2f2f",
    minWidth: 140,
  },
  buttonText: { fontSize: 30, color: "#fff", fontWeight: "600" }, 
  smallLink: {
    fontSize: 16,
    textDecorationLine: "underline",
    color: "#0033aa",
  },
  row: { flexDirection: "row", gap: 12 },
});

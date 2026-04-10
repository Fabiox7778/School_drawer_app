import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function TarefasScreen() {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.header}>
                <Text style={styles.emoji}>📚</Text>
                <Text style={styles.text}>Tarefas</Text>
                <Text style={styles.subtitle}>Suas matérias do semestre</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>🧮 Matemática</Text>
            </View>
            
            <View style={styles.card}>
                <Text style={styles.cardTitle}>💻 React Native</Text>
            </View>
            
            <View style={styles.card}>
                <Text style={styles.cardTitle}>🗄️ Banco de Dados</Text>
            </View>
            
            <View style={styles.card}>
                <Text style={styles.cardTitle}>📝 Português</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 24,
        backgroundColor: '#f0f4ff',
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
        marginTop: 16,
    },
    emoji: {
        fontSize: 48,
        marginBottom: 12,
    },
    text: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1e40af',
    },
    subtitle: {
        fontSize: 16,
        color: '#64748b',
        marginTop: 8,
    },
    card: {
        backgroundColor: '#ffffff',
        padding: 20,
        borderRadius: 12,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1e40af',
    },
});
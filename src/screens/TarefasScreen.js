import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function TarefasScreen() {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.header}>
                <Text style={styles.emoji}>📝</Text>
                <Text style={styles.text}>Tarefas</Text>
                <Text style={styles.subtitle}>Suas atividades pendentes</Text>
            </View>

            {/* Tarefa 1 */}
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Entregar atividade de lógica</Text>
                <Text style={styles.cardDesc}>Finalizar a lista de exercícios 03 e enviar pelo portal até sexta-feira.</Text>
            </View>

            {/* Tarefa 2 */}
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Revisar navegação</Text>
                <Text style={styles.cardDesc}>Estudar a documentação do Drawer Navigator para o projeto de React Native.</Text>
            </View>

            {/* Tarefa 3 */}
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Ler artigo de Banco de Dados</Text>
                <Text style={styles.cardDesc}>Leitura do material complementar sobre modelagem relacional para a próxima aula.</Text>
            </View>

            {/* Tarefa 4 */}
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Reunião de Projeto</Text>
                <Text style={styles.cardDesc}>Call com o grupo no Discord às 19h para definir as cores do aplicativo.</Text>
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
        borderLeftWidth: 4,
        borderLeftColor: '#1e40af',
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1e40af',
        marginBottom: 6,
    },
    cardDesc: {
        fontSize: 14,
        color: '#475569',
        lineHeight: 20,
    },
});
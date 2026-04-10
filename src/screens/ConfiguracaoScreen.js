import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';

export default function ConfiguracoesScreen() {
    const [notificacoes, setNotificacoes] = useState(true);
    const [temaEscuro, setTemaEscuro] = useState(false);
    const [sincronizacao, setSincronizacao] = useState(true);

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.header}>
                <Text style={styles.emoji}>⚙️</Text>
                <Text style={styles.text}>Configurações</Text>
                <Text style={styles.subtitle}>Ajuste as preferências do app</Text>
            </View>

            <View style={styles.card}>
                {/* Opção 1 */}
                <View style={styles.settingRow}>
                    <View>
                        <Text style={styles.settingTitle}>🔔 Notificações</Text>
                        <Text style={styles.settingDesc}>Receber alertas de tarefas</Text>
                    </View>
                    <Switch
                        trackColor={{ false: '#cbd5e1', true: '#93c5fd' }}
                        thumbColor={notificacoes ? '#1e40af' : '#f8fafc'}
                        onValueChange={() => setNotificacoes(!notificacoes)}
                        value={notificacoes}
                    />
                </View>

                <View style={styles.divider} />

                {/* Opção 2 */}
                <View style={styles.settingRow}>
                    <View>
                        <Text style={styles.settingTitle}>🌙 Tema Escuro</Text>
                        <Text style={styles.settingDesc}>Mudar cores do aplicativo</Text>
                    </View>
                    <Switch
                        trackColor={{ false: '#cbd5e1', true: '#93c5fd' }}
                        thumbColor={temaEscuro ? '#1e40af' : '#f8fafc'}
                        onValueChange={() => setTemaEscuro(!temaEscuro)}
                        value={temaEscuro}
                    />
                </View>

                <View style={styles.divider} />

                {/* Opção 3 */}
                <View style={styles.settingRow}>
                    <View>
                        <Text style={styles.settingTitle}>🔄 Sincronização</Text>
                        <Text style={styles.settingDesc}>Salvar dados em nuvem</Text>
                    </View>
                    <Switch
                        trackColor={{ false: '#cbd5e1', true: '#93c5fd' }}
                        thumbColor={sincronizacao ? '#1e40af' : '#f8fafc'}
                        onValueChange={() => setSincronizacao(!sincronizacao)}
                        value={sincronizacao}
                    />
                </View>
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
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    settingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    settingTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1e40af',
        marginBottom: 4,
    },
    settingDesc: {
        fontSize: 14,
        color: '#64748b',
    },
    divider: {
        height: 1,
        backgroundColor: '#e2e8f0', // Uma linha sutil para separar as opções
        marginVertical: 4,
    },
});
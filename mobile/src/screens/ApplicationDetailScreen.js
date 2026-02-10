import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Button, Alert, ActivityIndicator } from 'react-native';
import axios from 'axios';
import API_URL from '../config'; // Yapılandırma dosyasını import et

const ApplicationDetailScreen = ({ route, navigation }) => {
    const { application } = route.params;

    const [currentStatus, setCurrentStatus] = useState(application.status);
    const [loading, setLoading] = useState(false);

    const handleStatusUpdate = async (newStatus) => {
        setLoading(true);
        try {
            await axios.put(`${API_URL}/applications/${application.id}`, { status: newStatus });
            setCurrentStatus(newStatus);
            Alert.alert('Başarılı', 'Başvuru durumu güncellendi.');
        } catch (error) {
            console.error(error);
            Alert.alert('Hata', 'Durum güncellenirken bir sorun oluştu.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>Başvuru Detayları</Text>
                <Text style={styles.text}>Müşteri: <Text style={styles.bold}>{application.clientName}</Text></Text>
                <Text style={styles.text}>Ülke: <Text style={styles.bold}>{application.country}</Text></Text>
                <Text style={styles.text}>Vize Türü: <Text style={styles.bold}>{application.visaType}</Text></Text>
                <Text style={styles.text}>Mevcut Durum: <Text style={styles.bold}>{currentStatus}</Text></Text>

                <View style={styles.separator} />

                <Text style={styles.subtitle}>Durumu Güncelle</Text>
                {loading ? (
                    <ActivityIndicator size="small" />
                ) : (
                    <View style={styles.buttonContainer}>
                        <Button title="Beklemede" onPress={() => handleStatusUpdate('Beklemede')} />
                        <Button title="Onaylandı" onPress={() => handleStatusUpdate('Onaylandı')} color="green" />
                        <Button title="Reddedildi" onPress={() => handleStatusUpdate('Reddedildi')} color="red" />
                    </View>
                )}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 20,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 18,
        fontWeight: '600',
        marginTop: 20,
        marginBottom: 10,
    },
    text: {
        fontSize: 16,
        marginBottom: 10,
    },
    bold: {
        fontWeight: 'bold',
    },
    separator: {
        height: 1,
        backgroundColor: '#e0e0e0',
        marginVertical: 15,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 10,
    },
});

export default ApplicationDetailScreen;

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, ActivityIndicator, RefreshControl, TouchableOpacity } from 'react-native';
import axios from 'axios';
import API_URL from '../config'; // Yapılandırma dosyasını import et

const DashboardScreen = ({ navigation }) => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState(null);

    const fetchApplications = async () => {
        try {
            const response = await axios.get(`${API_URL}/applications`);
            setApplications(response.data);
            setError(null);
        } catch (e) {
            console.error(e);
            setError('Veriler yüklenirken bir hata oluştu.');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        fetchApplications();
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => navigation.navigate('ApplicationDetail', { application: item })}>
            <View style={styles.item}>
                <View>
                    <Text style={styles.clientName}>{item.clientName}</Text>
                    <Text>{item.country} - {item.visaType}</Text>
                </View>
                <Text style={[styles.status, styles[item.status] || styles.defaultStatus]}>{item.status}</Text>
            </View>
        </TouchableOpacity>
    );

    if (loading) {
        return <ActivityIndicator size="large" style={styles.loader} />;
    }

    if (error) {
        return <Text style={styles.errorText}>{error}</Text>;
    }

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={applications}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                ListHeaderComponent={<Text style={styles.title}>Vize Başvuruları</Text>}
                ListEmptyComponent={<Text style={styles.emptyText}>Henüz başvuru bulunmuyor.</Text>}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 20,
    },
    item: {
        backgroundColor: 'white',
        padding: 20,
        marginVertical: 8,
        marginHorizontal: 16,
        borderRadius: 5,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
    },
    clientName: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    status: {
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 15,
        color: 'white',
        fontWeight: 'bold',
        fontSize: 12,
        textTransform: 'capitalize',
    },
    defaultStatus: {
        backgroundColor: 'gray',
    },
    loader: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorText: {
        flex: 1,
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
        color: 'red',
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
        color: 'gray',
    },
});

export default DashboardScreen;

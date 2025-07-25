import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  Image,
  Modal,
  TextInput,
  Alert,
  Dimensions,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Calendar } from 'react-native-calendars';
import { launchImageLibrary, launchCamera, ImagePickerOptions } from 'react-native-image-picker';
import { Colors } from '../../constants/colors';
import { ProgressPhotos, ProgressPhotoData } from '../../types';
import analyticsService from '../../services/analytics.service';
import StatCard from '../../components/analytics/StatCard';

const screenWidth = Dimensions.get('window').width;
const photoSize = (screenWidth - 48) / 2;

export default function ProgressPhotosScreen({ navigation }: any) {
  const [photosData, setPhotosData] = useState<ProgressPhotos | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<ProgressPhotoData | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState<number>(365);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Add photo form state
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [photoUri, setPhotoUri] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const periods = [
    { label: '3개월', value: 90 },
    { label: '6개월', value: 180 },
    { label: '1년', value: 365 },
    { label: '전체', value: 1000 },
  ];

  useEffect(() => {
    loadData();
  }, [selectedPeriod]);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await analyticsService.getProgressPhotos(selectedPeriod);
      setPhotosData(data);
    } catch (error) {
      console.error('Error loading progress photos:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const pickImage = () => {
    Alert.alert(
      '사진 선택',
      '진행 사진을 어떻게 추가하시겠습니까?',
      [
        { text: '취소', style: 'cancel' },
        { text: '카메라', onPress: () => openCamera() },
        { text: '갤러리', onPress: () => openGallery() },
      ]
    );
  };

  const openCamera = () => {
    const options: ImagePickerOptions = {
      mediaType: 'photo',
      quality: 0.8,
    };

    launchCamera(options, (response) => {
      if (response.assets && response.assets[0]) {
        setPhotoUri(response.assets[0].uri || '');
      }
    });
  };

  const openGallery = () => {
    const options: ImagePickerOptions = {
      mediaType: 'photo',
      quality: 0.8,
    };

    launchImageLibrary(options, (response) => {
      if (response.assets && response.assets[0]) {
        setPhotoUri(response.assets[0].uri || '');
      }
    });
  };

  const handleAddPhoto = async () => {
    if (!photoUri) {
      Alert.alert('오류', '사진을 선택해주세요.');
      return;
    }

    try {
      // In a real app, you would upload the image to your server first
      // and get back a URL. For this demo, we'll use the local URI.
      const photoData: ProgressPhotoData = {
        photoId: '', // Will be set by the server
        photoUrl: photoUri,
        takenDate: selectedDate,
        weight: weight ? parseFloat(weight) : null,
        notes,
      };

      await analyticsService.addProgressPhoto(photoData);
      setShowAddModal(false);
      resetForm();
      loadData();
      Alert.alert('성공', '진행 사진이 추가되었습니다.');
    } catch (error) {
      console.error('Error adding photo:', error);
      Alert.alert('오류', '사진 추가에 실패했습니다.');
    }
  };

  const resetForm = () => {
    setPhotoUri('');
    setWeight('');
    setNotes('');
    setSelectedDate(new Date().toISOString().split('T')[0]);
  };

  if (loading && !photosData) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>진행 사진을 불러오는 중...</Text>
      </View>
    );
  }

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Icon name="arrow-back" size={24} color={Colors.text} />
      </TouchableOpacity>
      <Text style={styles.title}>진행 사진</Text>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setShowAddModal(true)}
      >
        <Icon name="add" size={24} color={Colors.primary} />
      </TouchableOpacity>
    </View>
  );

  const renderPeriodSelector = () => (
    <View style={styles.periodSelector}>
      {periods.map((period) => (
        <TouchableOpacity
          key={period.value}
          style={[
            styles.periodButton,
            selectedPeriod === period.value && styles.periodButtonActive,
          ]}
          onPress={() => setSelectedPeriod(period.value)}
        >
          <Text
            style={[
              styles.periodButtonText,
              selectedPeriod === period.value && styles.periodButtonTextActive,
            ]}
          >
            {period.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderSummaryCards = () => {
    if (!photosData) return null;

    const { summary } = photosData;

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>사진 개요</Text>
        <View style={styles.cardGrid}>
          <View style={styles.cardRow}>
            <StatCard
              title="총 사진"
              value={summary.totalPhotos}
              subtitle="장"
              icon="camera-alt"
            />
            <StatCard
              title="이번 달"
              value={summary.photosThisMonth}
              subtitle="장 추가"
              icon="today"
            />
          </View>
        </View>
      </View>
    );
  };

  const renderPhotoGrid = () => {
    if (!photosData || photosData.photos.length === 0) {
      return (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>최근 사진</Text>
          <View style={styles.emptyState}>
            <Icon name="camera-alt" size={48} color={Colors.textLight} />
            <Text style={styles.emptyText}>아직 진행 사진이 없습니다.</Text>
            <Text style={styles.emptySubtext}>
              운동 진행 상황을 사진으로 기록해보세요.
            </Text>
            <TouchableOpacity
              style={styles.addPhotoButton}
              onPress={() => setShowAddModal(true)}
            >
              <Text style={styles.addPhotoButtonText}>첫 사진 추가하기</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    const renderPhotoItem = ({ item }: { item: ProgressPhotoData }) => (
      <TouchableOpacity
        style={styles.photoItem}
        onPress={() => {
          setSelectedPhoto(item);
          setShowImageModal(true);
        }}
      >
        <Image source={{ uri: item.photoUrl }} style={styles.photoImage} />
        <View style={styles.photoOverlay}>
          <Text style={styles.photoDate}>
            {analyticsService.formatDate(item.takenDate, 'short')}
          </Text>
          {item.weight && (
            <Text style={styles.photoWeight}>{item.weight}kg</Text>
          )}
        </View>
      </TouchableOpacity>
    );

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>진행 사진</Text>
        <FlatList
          data={photosData.photos}
          renderItem={renderPhotoItem}
          keyExtractor={(item) => item.photoId}
          numColumns={2}
          columnWrapperStyle={styles.photoRow}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
        />
      </View>
    );
  };

  const renderMonthlyView = () => {
    if (!photosData || Object.keys(photosData.photosByMonth).length === 0) return null;

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>월별 진행</Text>
        {Object.entries(photosData.photosByMonth)
          .sort(([a], [b]) => b.localeCompare(a))
          .map(([month, photos]) => (
            <View key={month} style={styles.monthSection}>
              <Text style={styles.monthTitle}>
                {new Date(month + '-01').toLocaleDateString('ko-KR', {
                  year: 'numeric',
                  month: 'long'
                })}
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.monthPhotos}>
                  {photos.map((photo) => (
                    <TouchableOpacity
                      key={photo.photoId}
                      style={styles.monthPhotoItem}
                      onPress={() => {
                        setSelectedPhoto(photo);
                        setShowImageModal(true);
                      }}
                    >
                      <Image source={{ uri: photo.photoUrl }} style={styles.monthPhotoImage} />
                      <Text style={styles.monthPhotoDate}>
                        {new Date(photo.takenDate).getDate()}일
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>
          ))}
      </View>
    );
  };

  const renderTips = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>사진 촬영 팁</Text>
      <View style={styles.tipCard}>
        <Icon name="lightbulb" size={24} color={Colors.warning} />
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>일관된 조건</Text>
          <Text style={styles.tipDescription}>
            같은 시간, 같은 장소, 같은 자세로 촬영하세요.
          </Text>
        </View>
      </View>
      <View style={styles.tipCard}>
        <Icon name="schedule" size={24} color={Colors.accent} />
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>정기적인 촬영</Text>
          <Text style={styles.tipDescription}>
            주 1회 또는 월 2회 정도로 꾸준히 촬영하세요.
          </Text>
        </View>
      </View>
      <View style={styles.tipCard}>
        <Icon name="visibility" size={24} color={Colors.success} />
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>다양한 각도</Text>
          <Text style={styles.tipDescription}>
            정면, 측면, 후면에서 촬영하여 전체적인 변화를 확인하세요.
          </Text>
        </View>
      </View>
    </View>
  );

  const renderAddModal = () => (
    <Modal
      visible={showAddModal}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <TouchableOpacity onPress={() => {
            setShowAddModal(false);
            resetForm();
          }}>
            <Text style={styles.modalCancel}>취소</Text>
          </TouchableOpacity>
          <Text style={styles.modalTitle}>진행 사진 추가</Text>
          <TouchableOpacity onPress={handleAddPhoto}>
            <Text style={styles.modalSave}>저장</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.modalContent}>
          <TouchableOpacity style={styles.photoSelector} onPress={pickImage}>
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={styles.selectedPhoto} />
            ) : (
              <View style={styles.photoPlaceholder}>
                <Icon name="camera-alt" size={48} color={Colors.textLight} />
                <Text style={styles.photoPlaceholderText}>사진 선택</Text>
              </View>
            )}
          </TouchableOpacity>

          <View style={styles.dateSection}>
            <Text style={styles.inputLabel}>촬영 날짜</Text>
            <Calendar
              current={selectedDate}
              onDayPress={(day) => setSelectedDate(day.dateString)}
              maxDate={new Date().toISOString().split('T')[0]}
              theme={{
                selectedDayBackgroundColor: Colors.primary,
                selectedDayTextColor: Colors.surface,
                todayTextColor: Colors.primary,
                dayTextColor: Colors.text,
                textDisabledColor: Colors.textLight,
                monthTextColor: Colors.text,
                arrowColor: Colors.primary,
              }}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>체중 (kg) - 선택사항</Text>
            <TextInput
              style={styles.input}
              value={weight}
              onChangeText={setWeight}
              placeholder="체중 입력"
              keyboardType="decimal-pad"
              placeholderTextColor={Colors.textLight}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>메모 - 선택사항</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={notes}
              onChangeText={setNotes}
              placeholder="운동 상태나 느낀 점을 기록해보세요"
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              placeholderTextColor={Colors.textLight}
            />
          </View>
        </ScrollView>
      </View>
    </Modal>
  );

  const renderImageModal = () => (
    <Modal
      visible={showImageModal}
      animationType="fade"
      transparent
      onRequestClose={() => setShowImageModal(false)}
    >
      <View style={styles.imageModalContainer}>
        <TouchableOpacity
          style={styles.imageModalOverlay}
          onPress={() => setShowImageModal(false)}
        />
        <View style={styles.imageModalContent}>
          <TouchableOpacity
            style={styles.imageModalClose}
            onPress={() => setShowImageModal(false)}
          >
            <Icon name="close" size={24} color={Colors.surface} />
          </TouchableOpacity>
          {selectedPhoto && (
            <>
              <Image source={{ uri: selectedPhoto.photoUrl }} style={styles.fullImage} />
              <View style={styles.imageInfo}>
                <Text style={styles.imageDate}>
                  {analyticsService.formatDate(selectedPhoto.takenDate, 'long')}
                </Text>
                {selectedPhoto.weight && (
                  <Text style={styles.imageWeight}>체중: {selectedPhoto.weight}kg</Text>
                )}
                {selectedPhoto.notes && (
                  <Text style={styles.imageNotes}>{selectedPhoto.notes}</Text>
                )}
              </View>
            </>
          )}
        </View>
      </View>
    </Modal>
  );

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {renderHeader()}
      {renderPeriodSelector()}
      {renderSummaryCards()}
      {renderPhotoGrid()}
      {renderMonthlyView()}
      {renderTips()}
      {renderAddModal()}
      {renderImageModal()}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    color: Colors.textSecondary,
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    flex: 1,
    textAlign: 'center',
  },
  addButton: {
    padding: 8,
  },
  periodSelector: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginHorizontal: 4,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    alignItems: 'center',
  },
  periodButtonActive: {
    backgroundColor: Colors.primary,
  },
  periodButtonText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  periodButtonTextActive: {
    color: Colors.surface,
    fontWeight: 'bold',
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 16,
  },
  cardGrid: {
    gap: 12,
  },
  cardRow: {
    flexDirection: 'row',
    gap: 12,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: Colors.surface,
    borderRadius: 12,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: 16,
    fontWeight: '500',
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  addPhotoButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  addPhotoButtonText: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: 'bold',
  },
  photoRow: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  photoItem: {
    width: photoSize,
    height: photoSize,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
  },
  photoImage: {
    width: '100%',
    height: '100%',
  },
  photoOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  photoDate: {
    color: Colors.surface,
    fontSize: 12,
    fontWeight: '500',
  },
  photoWeight: {
    color: Colors.surface,
    fontSize: 10,
  },
  monthSection: {
    marginBottom: 20,
  },
  monthTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 12,
  },
  monthPhotos: {
    flexDirection: 'row',
    paddingHorizontal: 4,
  },
  monthPhotoItem: {
    marginHorizontal: 4,
    alignItems: 'center',
  },
  monthPhotoImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  monthPhotoDate: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  tipContent: {
    flex: 1,
    marginLeft: 12,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  tipDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalCancel: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  modalSave: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: 'bold',
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 16,
  },
  photoSelector: {
    marginVertical: 16,
    alignItems: 'center',
  },
  selectedPhoto: {
    width: 200,
    height: 200,
    borderRadius: 12,
  },
  photoPlaceholder: {
    width: 200,
    height: 200,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoPlaceholderText: {
    color: Colors.textLight,
    fontSize: 16,
    marginTop: 8,
  },
  dateSection: {
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: Colors.text,
  },
  textArea: {
    height: 80,
  },
  imageModalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageModalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  imageModalContent: {
    maxWidth: screenWidth - 32,
    maxHeight: '90%',
  },
  imageModalClose: {
    position: 'absolute',
    top: -40,
    right: 0,
    zIndex: 1,
    padding: 8,
  },
  fullImage: {
    width: screenWidth - 32,
    height: screenWidth - 32,
    borderRadius: 12,
    resizeMode: 'contain',
  },
  imageInfo: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 16,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    marginTop: -12,
  },
  imageDate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  imageWeight: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  imageNotes: {
    fontSize: 14,
    color: Colors.text,
    lineHeight: 20,
  },
});
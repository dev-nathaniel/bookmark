import { View, Text, Touchable, TouchableOpacity, TextInput, LayoutChangeEvent, Image, KeyboardAvoidingView, Keyboard, Alert } from 'react-native'
import React, { use, useEffect } from 'react'
import { router } from 'expo-router'
import { AnimatePresence, MotiView } from 'moti';
import { BaseAnimationBuilder, LayoutAnimationFunction, LayoutAnimationsValues, LayoutAnimationType, LinearTransition, withSpring, withTiming } from 'react-native-reanimated';
import { AntDesign, Entypo, Feather, FontAwesome, FontAwesome6, Ionicons } from '@expo/vector-icons';
import { Dimensions } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import {useAudioRecorder, AudioModule, RecordingPresets, setAudioModeAsync, useAudioRecorderState, useAudioPlayer, useAudioPlayerStatus} from 'expo-audio';

type AddOption = 'link' | 'image' | 'folder' | 'audio' | 'text' | null;

const TabBar = () => {
    const [visible, setVisible] = React.useState(false);
    const [addOption, setAddOption] = React.useState<AddOption>(null);
    const [modal, setModal] = React.useState(false);
    const [optionCurrentLayout, setOptionCurrentLayout] = React.useState<{ width: number; height: number }>({ width: 0, height: 0 });
    const [optionNextLayout, setOptionNextLayout] = React.useState<{ width: number; height: number }>({ width: 0, height: 0 });
    const [image, setImage] = React.useState<string | null>(null);
    const [keyboardVisible, setKeyboardVisible] = React.useState(false);
    const [audio, setAudio] = React.useState<string | null>(null);

    const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
    const recorderState = useAudioRecorderState(audioRecorder);
    const player = useAudioPlayer(audio);
    const playerStatus = useAudioPlayerStatus(player);

    player.volume = 1000;

    // console.log(playerStatus, 'playerStatus', 12);

    const screenWidth = Dimensions.get('window').width;
    // console.log(visible, 'visible', 13);

    // console.log(addOption, 'addOption', 15);

    const record = async () => {
        try {
            await audioRecorder.prepareToRecordAsync();
            audioRecorder.record();
            console.log('Recording started');
            handleAddOption('audio');
        } catch (error) {
            console.error('Error starting recording:', error);
        }
    };

    // console.log(recorderState, 'recorderState', 40);

    const stopRecording = async () => {
        try {
            await audioRecorder.stop();
            console.log('Recording stopped and saved:', audioRecorder.uri);
            setAudio(audioRecorder.uri);
            player.replace(audioRecorder.uri);
        } catch (error) {
            console.error('Error stopping recording:', error);
        }
    };

    const playAudio = async () => {
        try {
            await player.play();
            console.log('Audio playback started');
        } catch (error) {
            console.error('Error playing audio:', error);
        }
    };

    useEffect(() => {
        (async () => {
            const status = await AudioModule.requestRecordingPermissionsAsync();
            if (status.granted) {
                console.log('Recording permission granted');
                setAudioModeAsync({
                    allowsRecording: true,
                    playsInSilentMode: true
                });
            } else {
                console.log('Recording permission denied');
                Alert.alert(
                    'Permission to access microphone was Denied',
                    'Please enable microphone access in your device settings to use audio recording features.',
                    [{ text: 'OK' }]
                );
            }
        })();
    }, []);

    const handleImagePicker = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images', 'livePhotos', 'videos'],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        console.log(result, 'result');

        if (!result.canceled) {
            setImage(result.assets[0].uri);
            handleAddOption('image');
        }
    };

    const handleAddOption = (option: AddOption) => {
        setAddOption(option);
    }

    const handleVisible = () => {
        setVisible(!visible);
        setAddOption(null);
    }

    const customLayoutTransition = (values: LayoutAnimationsValues) => {
        'worklet';
        return {
            animations: {
                originX: withTiming(values.targetOriginX),
                // originY: withDelay(
                //     1000,
                //     withTiming(values.targetOriginY, { duration: 1000 })
                // ),
                // width: withTiming(values.targetWidth),
                // translateX: 100
                // height: withSpring(values.targetHeight),
                // scale: values.targetWidth / values.currentWidth,
            },

            initialValues: {
                originX: values.currentOriginX,
                // originY: values.currentOriginY,
                // translateX: 0,
                // width: values.currentWidth,
                // height: values.currentHeight,
                // scale: 1,
            },
        };
    };

    const onLayoutChange = (e: LayoutChangeEvent) => {
        // console.log('onLayoutChange', e);
        console.log(e.nativeEvent.layout, 'layout');
        // Handle layout change if needed
        setOptionCurrentLayout({
            width: e.nativeEvent.layout.width,
            height: e.nativeEvent.layout.height,
        });
    }

    useEffect(() => {
        const playerListener = player.addListener('playbackStatusUpdate', (status) => {
            console.log('Playback status update:', status);
            if (status.isLoaded) {
                console.log('Audio is loaded');
            } else {
                console.log('Audio is not loaded');
            }
            if (status.playing) {
                console.log('Audio is playing');
            } else {
                console.log('Audio is paused or stopped');
            }
            if (status.duration) {
                console.log('Audio duration:', status.duration);
            }
            if (status.didJustFinish) {
                console.log('Audio playback finished');
                // Optionally, you can reset the player or perform any action when playback finishes
                player.seekTo(0);
            }
        }
        );

        return () => {
            playerListener.remove();
        };
    }, [player]);

    // console.log(audioRecorder.uri, 'audioRecorder.uri', 163);

    useEffect(() => {
        const showSubscription = Keyboard.addListener('keyboardDidShow', () => {
            setKeyboardVisible(true);
        });
        const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {    
            setKeyboardVisible(false);;
        }
        );
        return () => {
            showSubscription.remove();
            hideSubscription.remove();
        };
    }, []);
    return (
        <KeyboardAvoidingView behavior='position'>
            {/* <MotiView style={{ */}
            <MotiView layout={(addOption === 'image') ? LinearTransition : undefined} style={{
                position: 'absolute', 
                left: '50%',
                transform: [{ translateX: '-50%' }],
                bottom: 0, 
                gap: 8,
                // flex: 1
                // alignItems: 'center',
                // justifyContent: 'center'
            }}>
                {!modal ?
                    <>
                        <AnimatePresence>
                            {/* {visible && <MotiView layout={LinearTransition.springify().damping(80).stiffness(200)} transition={{ translateY: { type: 'timing' } }} animate={{ translateY: 0, opacity: 1, scale: 1 }} from={{ translateY: 40, opacity: 0, scale: 0.3 }} exit={{ translateY: 40, opacity: 0, scale: 0.3 }} style={{ backgroundColor: '#d9d9d9', padding: 8, borderRadius: 16, flexDirection: 'row', alignSelf: 'center', gap: 8, alignItems: 'center', justifyContent: 'center' }}> */}
                            {/* {visible && <MotiView layout={customLayoutTransition} transition={{ translateY: { type: 'timing' } }} animate={{ translateY: 0, opacity: 1, scale: 1 }} from={{ translateY: 40, opacity: 0, scale: 0.3 }} exit={{ translateY: 40, opacity: 0, scale: 0.3 }} style={{ backgroundColor: '#d9d9d9', padding: 8, borderRadius: 16, flexDirection: 'row', alignSelf: 'center', gap: 8, alignItems: 'center', justifyContent: 'center' }}> */}
                            {visible && <MotiView transition={{ translateY: { type: 'timing' } }} animate={{ translateY: 0, opacity: 1, scale: 1 }} from={{ translateY: 40, opacity: 0, scale: 0.3 }} exit={{ translateY: 40, opacity: 0, scale: 0.3 }} style={{ backgroundColor: '#d9d9d9', padding: 8, borderRadius: 16, flexDirection: 'row', alignSelf: 'center', gap: 8, alignItems: 'center', justifyContent: 'center' }}>
                                {/* {visible && <MotiView onLayout={(e) => onLayoutChange(e)} transition={{ translateY: { type: 'timing' } }} animate={{ translateY: 0, opacity: 1, scale: 1 }} from={{ translateY: 40, opacity: 0, scale: 0.3 }} exit={{ translateY: 40, opacity: 0, scale: 0.3 }} style={{ backgroundColor: '#d9d9d9', padding: 8, borderRadius: 16, flexDirection: 'row', alignSelf: 'center', gap: 8, alignItems: 'center', justifyContent: 'center' }}> */}
                                {addOption === 'audio' &&
                                    <>
                                        <View style={{ padding: 15, borderRadius: 100, backgroundColor: '#000', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flex: 1 }}>
                                            <Text style={{ fontSize: 16, color: 'white' }}>
                                                {audioRecorder.isRecording ? `${Math.floor((recorderState.durationMillis ?? 0) / 60000)
                                                    .toString()
                                                    .padStart(2, '0')}:${Math.floor(((recorderState.durationMillis ?? 0) % 60000) / 1000)
                                                    .toString()
                                                    .padStart(2, '0')}`
                                                : `${Math.floor((player.currentTime ?? 0) / 60).toString().padStart(2, '0')}:${Math.floor((player.currentTime ?? 0) % 60)
                                                    .toString()
                                                    .padStart(2, '0')}`}
                                            </Text>
                                            <View>
                                                <Text style={{ fontSize: 16, color: 'white' }}>
                                                    {audioRecorder.isRecording ? (() => {
                                                        const maxMillis = 5 * 60 * 1000;
                                                        const remainingMillis = Math.max(0, maxMillis - (recorderState.durationMillis ?? 0));
                                                        const minutes = Math.floor(remainingMillis / 60000).toString().padStart(2, '0');
                                                        const seconds = Math.floor((remainingMillis % 60000) / 1000).toString().padStart(2, '0');
                                                        return `${minutes}:${seconds}`;
                                                    })()
                                                : `${Math.floor((player.duration ?? 0) / 60).toString().padStart(2, '0')}:${Math.floor((player.duration ?? 0) % 60)
                                                    .toString()
                                                    .padStart(2, '0')}`}
                                                </Text>
                                            </View>
                                        </View>

                                    </>
                                }

                                {addOption === 'image' && image &&
                                    <View style={{ padding: 5 }}>
                                        <Image source={{ uri: image }} style={{ width: screenWidth * 0.7, height: 150, borderRadius: 12 }} />
                                        {/* <TouchableOpacity onPress={() => { handleAddOption(null) }}> */}
                                            <View style={{ padding: 10, borderRadius: 100, backgroundColor: '#fff', marginTop: 10 }}>
                                                <TextInput style={{ color: 'black' }} placeholderTextColor={'#00000070'} placeholder='Caption...' />
                                            </View>
                                        {/* </TouchableOpacity> */}
                                    </View>
                                }

                                {addOption === 'link' &&
                                    <View style={{ padding: 5, }}>
                                        <TextInput style={{ width: screenWidth * 0.7 }} placeholder="Paste your link here" />
                                        <TouchableOpacity onPress={() => { handleAddOption(null) }}>
                                            <View style={{ padding: 10, borderRadius: 100, backgroundColor: '#000', marginTop: 10, alignItems: 'center', justifyContent: 'center' }}>
                                                <Text style={{ color: 'white' }}>Done</Text>
                                            </View>
                                        </TouchableOpacity>
                                    </View>
                                }
                                {addOption === null && <>
                                    <TouchableOpacity onPress={() => { handleAddOption('link') }}>
                                        <View style={{ padding: 15, borderRadius: 100, backgroundColor: '#fff' }}>
                                            <View style={{ width: 20, height: 20, justifyContent: 'center', alignItems: 'center' }}>
                                                <Feather name="link" size={20} color="black" />
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => { handleImagePicker() }}>
                                        <View style={{ padding: 15, borderRadius: 100, backgroundColor: '#fff' }}>
                                            <View style={{ width: 20, height: 20, justifyContent: 'center', alignItems: 'center' }}>
                                                <Ionicons name="images-outline" size={20} color="black" />
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => { handleAddOption('folder') }}>
                                        <View style={{ padding: 15, borderRadius: 100, backgroundColor: '#fff' }}>
                                            <View style={{ width: 20, height: 20, justifyContent: 'center', alignItems: 'center' }}>
                                                <Ionicons name="folder-open-outline" size={20} color="black" />
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => { record() }}>
                                        <View style={{ padding: 15, borderRadius: 100, backgroundColor: '#fff' }}>
                                            <View style={{ width: 20, height: 20, justifyContent: 'center', alignItems: 'center' }}>
                                                <Feather name="mic" size={20} color="black" />
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => { handleAddOption('text') }}>
                                        <View style={{ padding: 15, borderRadius: 100, backgroundColor: '#fff' }}>
                                            <View style={{ width: 20, height: 20, justifyContent: 'center', alignItems: 'center' }}>
                                                <Ionicons name="text" size={20} color="black" />
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                </>}
                            </MotiView>}
                        </AnimatePresence>
                    </> : null}
                {!keyboardVisible && <MotiView from={{ translateY: 70 }} animate={{ translateY: 0 }} style={{ paddingHorizontal: 14, paddingVertical: 10, borderRadius: 60, flexDirection: 'row', gap: 24, backgroundColor: '#D9D9D9', alignItems: 'center', alignSelf: 'center' }}>
                    {!modal ?
                        <>
                            <TouchableOpacity onPress={() => { addOption === 'audio' ? handleAddOption(null) : router.push('/') }}>
                                <View style={{ padding: 15, borderRadius: 100, backgroundColor: '#fff', overflow: 'hidden' }}>
                                    <AnimatePresence exitBeforeEnter>
                                        <MotiView transition={{ type: 'timing' }} key={'home'} from={{ translateY: 50 }} animate={{ translateY: 0 }} exit={{ translateY: -50 }} style={{ width: 20, height: 20 }}>
                                            <View style={{ width: 20, height: 20 }}>
                                                <Feather name="home" size={20} color="black" />
                                            </View>
                                        </MotiView>
                                        
                                    </AnimatePresence>
                                </View>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={() => { addOption === 'audio' && recorderState.isRecording ? stopRecording() : addOption === 'audio' && !recorderState.isRecording && !player.playing ? playAudio() : addOption === 'audio' && !recorderState.isRecording && player.playing ? player.pause() : !addOption ? handleVisible() : handleAddOption(null) }}>
                                <View style={{ padding: 15, borderRadius: 100, backgroundColor: '#fff', overflow: 'hidden' }}>
                                    <AnimatePresence exitBeforeEnter>
                                        {addOption !== 'audio' && <MotiView transition={{ type: 'timing' }} key={'plus'} from={{ translateY: 50 }} animate={{ translateY: 0 }} exit={{ translateY: -50 }} style={{ width: 20, height: 20 }}>
                                            <AntDesign style={{transform: [{rotate: addOption ? '45deg' : '0deg'}]}} name="plus" size={20} color="black" />
                                        </MotiView>}
                                        {addOption === 'audio' && recorderState.isRecording &&
                                        <MotiView transition={{ type: 'timing' }} key={'stop'} from={{ translateY: 50 }} animate={{ translateY: 0 }} exit={{ translateY: -50 }} style={{ width: 20, height: 20 }}>
                                            <View style={{ width: 20, height: 20, justifyContent: 'center', alignItems: 'center' }}>
                                                <Entypo name="controller-stop" size={20} color="black" />
                                            </View>
                                        </MotiView>
                                        }
                                        {addOption === 'audio' && !recorderState.isRecording && <MotiView transition={{ type: 'timing' }} key={'pause'} from={{ translateY: 50 }} animate={{ translateY: 0 }} exit={{ translateY: -50 }} style={{ width: 20, height: 20 }}>
                                            <AntDesign name={player.playing ? "pause" : "play"} size={20} color="black" />
                                        </MotiView>}
                                    </AnimatePresence>
                                </View>

                            </TouchableOpacity>

                            <TouchableOpacity onPress={() => { router.push('/(tabs)/two') }}>
                                <View style={{ padding: 15, borderRadius: 100, backgroundColor: '#fff', overflow: 'hidden' }}>
                                    <AnimatePresence exitBeforeEnter>
                                        {!addOption && <MotiView transition={{ type: 'timing' }} key={'user'} from={{ translateY: 50 }} animate={{ translateY: 0 }} exit={{ translateY: -50 }} style={{ width: 20, height: 20 }}>
                                            <AntDesign name="user" size={20} color="black" />
                                        </MotiView>}
                                        {(addOption === 'audio' || addOption === 'image' || addOption === 'link') && <MotiView transition={{ type: 'timing' }} key={'upload'} from={{ translateY: 50 }} animate={{ translateY: 0 }} exit={{ translateY: -50 }} style={{ width: 20, height: 20 }}>
                                            <AntDesign name="upload" size={20} color="black" />
                                        </MotiView>}
                                    </AnimatePresence>
                                </View>
                            </TouchableOpacity>
                        </>
                        : null}
                </MotiView>}
            </MotiView>
        </KeyboardAvoidingView>
    )
}

export default TabBar

import { useEffect, useRef, useState } from 'react';
import {
  Mic,
  Square,
  Play,
  RotateCcw,
  AlertCircle,
  Upload,
} from 'lucide-react';

function AudioRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState('');
  const [audioFileName, setAudioFileName] = useState('');
  const [elapsedTime, setElapsedTime] = useState(0);
  const [error, setError] = useState('');

  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const audioChunksRef = useRef([]);
  const fileInputRef = useRef(null);

  // Release the previous audio URL
  useEffect(() => {
    return () => {
      if (audioURL) {
        URL.revokeObjectURL(audioURL);
      }
    };
  }, [audioURL]);

  // Stop microphone tracks when component unmounts
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  // Recording timer
  useEffect(() => {
    if (!isRecording) return;

    const timer = setInterval(() => {
      setElapsedTime((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRecording]);

  // Format recording time
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, '0')}:${String(
      remainingSeconds
    ).padStart(2, '0')}`;
  };

  // Upload an existing audio file
  const handleAudioUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedExtensions = /\.(mp3|wav|m4a|webm|ogg)$/i;

    if (!allowedExtensions.test(file.name)) {
      setError('Please upload an MP3, WAV, M4A, WEBM or OGG audio file.');
      event.target.value = '';
      return;
    }

    setError('');
    setElapsedTime(0);
    setAudioFileName(file.name);
    setAudioURL(URL.createObjectURL(file));

    event.target.value = '';
  };

  // Start microphone recording
  const startRecording = async () => {
    try {
      setError('');
      setAudioURL('');
      setAudioFileName('');
      setElapsedTime(0);
      audioChunksRef.current = [];

      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Microphone recording is not supported in this browser.');
      }

      if (typeof MediaRecorder === 'undefined') {
        throw new Error('Audio recording is not supported in this browser.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      streamRef.current = stream;

      const mimeType = [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/mp4',
      ].find((type) => MediaRecorder.isTypeSupported(type));

      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: recorder.mimeType || 'audio/webm',
        });

        if (audioBlob.size > 0) {
          setAudioURL(URL.createObjectURL(audioBlob));
          setAudioFileName('My Speech Recording');
        } else {
          setError('No audio was recorded. Please try again.');
        }

        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        setIsRecording(false);
      };

      recorder.start();
      setIsRecording(true);
    } catch (err) {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }

      setIsRecording(false);

      if (err.name === 'NotAllowedError') {
        setError('Microphone permission was denied. Please allow microphone access.');
      } else if (err.name === 'NotFoundError') {
        setError('No microphone was found on your device.');
      } else {
        setError(err.message || 'Unable to start recording.');
      }
    }
  };

  // Stop recording
  const stopRecording = () => {
    const recorder = mediaRecorderRef.current;

    if (recorder && recorder.state === 'recording') {
      recorder.stop();
    }
  };

  // Reset audio
  const resetRecording = () => {
    setAudioURL('');
    setAudioFileName('');
    setElapsedTime(0);
    setError('');
    audioChunksRef.current = [];

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section className="audio-recorder">
      <div className="recorder-heading">
        <div>
          <h2>Speech Practice</h2>
          <p>Record your voice or upload an existing audio file.</p>
        </div>

        <div className="recorder-mic-icon">
          <Mic size={22} />
        </div>
      </div>

      <div className="recorder-main">
        <div className={`recording-indicator ${isRecording ? 'active' : ''}`}>
          <span className="recording-dot"></span>
          {isRecording ? 'Recording in progress' : 'Ready to practice'}
        </div>

        <div className="recording-timer">
          {formatTime(elapsedTime)}
        </div>

        <p className="recorder-hint">
          {isRecording
            ? 'Speak clearly and naturally.'
            : 'Start a new recording or upload an existing audio file.'}
        </p>

        <div className="recorder-controls">
          {!isRecording ? (
            <button
              className="record-button"
              onClick={startRecording}
            >
              <Mic size={19} />
              Start Recording
            </button>
          ) : (
            <button
              className="stop-button"
              onClick={stopRecording}
            >
              <Square size={17} />
              Stop Recording
            </button>
          )}

          <input
            type="file"
            accept=".mp3,.wav,.m4a,.webm,.ogg,audio/*"
            ref={fileInputRef}
            onChange={handleAudioUpload}
            hidden
          />

          <button
            className="upload-button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isRecording}
          >
            <Upload size={18} />
            Upload Audio File
          </button>
        </div>

        {error && (
          <div className="recorder-error">
            <AlertCircle size={17} />
            <span>{error}</span>
          </div>
        )}

        {audioURL && !isRecording && (
          <div className="recording-result">
            <div className="result-heading">
              <div>
                <h3>Your Audio</h3>
                <p>{audioFileName || 'Your audio is ready to listen.'}</p>
              </div>

              <Play size={20} />
            </div>

            <audio
              controls
              src={audioURL}
              className="audio-player"
            >
              Your browser does not support audio playback.
            </audio>

            <button
              className="reset-button"
              onClick={resetRecording}
            >
              <RotateCcw size={16} />
              Choose Another Audio
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default AudioRecorder;

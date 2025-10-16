const video = document.getElementById('camera');
const frame = document.getElementById('frame');
const captureBtn = document.getElementById('capture');
const switchFrameBtn = document.getElementById('switch-frame');
const switchCameraBtn = document.getElementById('switch-camera');
const previewContainer = document.getElementById('preview-container');
const preview = document.getElementById('preview');
const retakeBtn = document.getElementById('retake');
const cameraContainer = document.getElementById('camera-container');

let currentFrame = 1;
let usingFrontCamera = false;
let stream;

// カメラ起動
async function startCamera() {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
  }

  const constraints = {
    video: {
      facingMode: usingFrontCamera ? 'user' : 'environment'
    }
  };

  try {
    stream = await navigator.mediaDevices.getUserMedia(constraints);
    video.srcObject = stream;
  } catch (err) {
    alert('カメラにアクセスできませんでした: ' + err);
  }
}

startCamera();

// フレーム切り替え
switchFrameBtn.addEventListener('click', () => {
  currentFrame = currentFrame === 1 ? 2 : 1;
  frame.src = `frame${currentFrame}.png`;
});

// カメラ切り替え
switchCameraBtn.addEventListener('click', async () => {
  usingFrontCamera = !usingFrontCamera;
  await startCamera();
});

// 撮影
captureBtn.addEventListener('click', () => {
  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext('2d');

  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  ctx.drawImage(frame, 0, 0, canvas.width, canvas.height);

  preview.src = canvas.toDataURL('image/png');
  previewContainer.style.display = 'block';
  cameraContainer.style.display = 'none';
});

// 撮り直し
retakeBtn.addEventListener('click', () => {
  previewContainer.style.display = 'none';
  cameraContainer.style.display = 'block';
});
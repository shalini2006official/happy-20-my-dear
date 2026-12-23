// YouTube IFrame API controller for "Thalaivar Romance" (Petta - Anirudh)
// Video ID: RYRtHfM1n3A
// Never autoplays; plays/pauses only when user clicks the music toggle button.

const YOUTUBE_VIDEO_ID = 'RYRtHfM1n3A';

class YouTubeMusicPlayer {
  constructor() {
    this.player = null;
    this.isReady = false;
    this.isPlaying = false;
    this.pendingPlay = false;
    this.onStateChangeCallback = null;
    this.initStarted = false;
  }

  init(onStateChange) {
    this.onStateChangeCallback = onStateChange;
    if (this.initStarted) return;
    this.initStarted = true;

    const createPlayer = () => {
      if (!document.getElementById('yt-music-player')) {
        const container = document.createElement('div');
        container.id = 'yt-music-player';
        container.style.position = 'fixed';
        container.style.width = '1px';
        container.style.height = '1px';
        container.style.opacity = '0.001';
        container.style.pointerEvents = 'none';
        container.style.bottom = '0';
        container.style.left = '0';
        document.body.appendChild(container);
      }

      this.player = new window.YT.Player('yt-music-player', {
        height: '1',
        width: '1',
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: YOUTUBE_VIDEO_ID,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: () => {
            this.isReady = true;
            this.player.setVolume(80);
            if (this.pendingPlay) {
              this.pendingPlay = false;
              this.player.playVideo();
            }
          },
          onStateChange: (event) => {
            const playing = event.data === window.YT.PlayerState.PLAYING;
            const pausedOrEnded =
              event.data === window.YT.PlayerState.PAUSED ||
              event.data === window.YT.PlayerState.ENDED;

            if (playing) {
              this.isPlaying = true;
              if (this.onStateChangeCallback) this.onStateChangeCallback(true);
            } else if (pausedOrEnded) {
              this.isPlaying = false;
              if (this.onStateChangeCallback) this.onStateChangeCallback(false);
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
      return;
    }

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') prevCallback();
      createPlayer();
    };

    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    }
  }

  toggle() {
    if (!this.isReady || !this.player) {
      this.pendingPlay = !this.pendingPlay;
      this.isPlaying = this.pendingPlay;
      return this.isPlaying;
    }

    if (this.isPlaying) {
      this.player.pauseVideo();
      this.isPlaying = false;
    } else {
      this.player.playVideo();
      this.isPlaying = true;
    }
    return this.isPlaying;
  }

  pause() {
    this.pendingPlay = false;
    this.isPlaying = false;
    if (this.isReady && this.player && typeof this.player.pauseVideo === 'function') {
      this.player.pauseVideo();
    }
  }
}

export const musicPlayer = new YouTubeMusicPlayer();

// adapter-example.ts

// Target interface: what the client expects
interface MediaPlayer {
  play(audioType: string, fileName: string): void;
}

// Adaptee interfaces / classes: existing libraries with incompatible methods
class Mp4Player {
  playMp4(fileName: string): void {
    console.log(`[Mp4Player] Playing MP4 file: ${fileName}`);
  }
}

class VlcPlayer {
  playVlc(fileName: string): void {
    console.log(`[VlcPlayer] Playing VLC file: ${fileName}`);
  }
}

// Adapter: implements the target interface and delegates to the correct adaptee
class MediaAdapter implements MediaPlayer {
  private mp4Player?: Mp4Player;
  private vlcPlayer?: VlcPlayer;

  constructor(private audioType: string) {
    // initialize only the adaptee we need (lazy)
    if (audioType.toLowerCase() === "mp4") {
      this.mp4Player = new Mp4Player();
    } else if (audioType.toLowerCase() === "vlc") {
      this.vlcPlayer = new VlcPlayer();
    }
  }

  play(audioType: string, fileName: string): void {
    switch (audioType.toLowerCase()) {
      case "mp4":
        if (!this.mp4Player) this.mp4Player = new Mp4Player();
        this.mp4Player.playMp4(fileName);
        break;
      case "vlc":
        if (!this.vlcPlayer) this.vlcPlayer = new VlcPlayer();
        this.vlcPlayer.playVlc(fileName);
        break;
      default:
        console.log(`[MediaAdapter] Unsupported audio type: ${audioType}`);
    }
  }
}

// Client class that expects to use MediaPlayer
class AudioPlayer implements MediaPlayer {
  private adapter?: MediaAdapter;

  play(audioType: string, fileName: string): void {
    const at = audioType.toLowerCase();

    if (at === "mp3") {
      // native handling
      console.log(`[AudioPlayer] Playing MP3 file: ${fileName}`);
    } else if (at === "mp4" || at === "vlc") {
      // use adapter
      this.adapter = new MediaAdapter(at);
      this.adapter.play(at, fileName);
    } else {
      console.log(`[AudioPlayer] Invalid media. ${audioType} format not supported`);
    }
  }
}

// Demo
function main() {
  const player = new AudioPlayer();

  player.play("mp3", "song1.mp3");
  player.play("mp4", "movie.mp4");
  player.play("vlc", "video.vlc");
  player.play("avi", "clip.avi"); // unsupported
}

main();

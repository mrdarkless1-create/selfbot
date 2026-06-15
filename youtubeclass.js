
// ============================================================
// Discord.js Music Player - YTDL Source
// Converted from Python (discord.py + youtube_dl)
// ============================================================

const ytdl = require('ytdl-core');
const { createAudioResource, AudioResource } = require('@discordjs/voice');

// ---- YTDL Options (mirrors ytdl_format_options) ----
const ytdlOptions = {
  // Request best audio-only format
  filter: 'audioonly',
  quality: 'highestaudio',
  highWaterMark: 1 << 25,       // 32 MB buffer
  dlChunkSize: 0,                // stream entire file
  liveBuffer: 40000,
};

// ---- FFmpeg Options ----
const ffmpegOptions = {
  options: '-vn',               // strip video
};

// ============================================================
// YTDLSource class — wraps AudioResource with metadata
// ============================================================
class YTDLSource {
  /**
   * @param {AudioResource} resource  - the @discordjs/voice AudioResource
   * @param {object}        data      - raw ytdl video info
   * @param {number}        volume    - 0.0 – 1.0
   */
  constructor(resource, data, volume = 0.5) {
    this.resource = resource;         // AudioResource (ready to play)
    this.data = data;                 // raw videoDetails
    this.title = data?.videoDetails?.title || 'Unknown';
    this.url = data?.videoDetails?.video_url || '';
    this.volume = volume;

    // Volume is baked into the resource at creation time;
    // if you need runtime volume control, use a VolumeTransformer
    // from @discordjs/voice / prism-media.
  }

  // ---- Factory: create from URL (or search string) ----
  /**
   * @param {string}  url     - YouTube URL or search term
   * @param {object}  [opts]
   * @param {boolean} [opts.stream=true]  – stream (true) vs download (false)
   * @param {number}  [opts.volume=0.5]
   * @returns {Promise<YTDLSource>}
   */
  static async fromUrl(url, { stream = true, volume = 0.5 } = {}) {
    // 1.  Fetch video info  (Python's extract_info)
    const info = await ytdl.getInfo(url);

    // If a playlist was returned, grab the first video
    let videoInfo = info;
    if (info.videoDetails?.media && info.videoDetails.media.category === 'Playlist') {
      // ytdl-core v4 returns playlist differently; handle if needed
    }

    // 2.  Choose audio format
    const format = ytdl.chooseFormat(videoInfo.formats, ytdlOptions);

    // 3.  Create readable stream
    const audioStream = ytdl.downloadFromInfo(videoInfo, {
      format: format,
      ...ytdlOptions,
    });

    // 4.  Build AudioResource (no FFmpeg transcoding by default;
    //     ytdl-core returns Opus natively for many formats)
    const resource = createAudioResource(audioStream, {
      inlineVolume: true,            // enable volume control
      metadata: {
        title: videoInfo.videoDetails.title,
        url: videoInfo.videoDetails.video_url,
      },
    });

    // Apply initial volume
    if (resource.volume) {
      resource.volume.setVolumeLogarithmic(volume);
    }

    return new YTDLSource(resource, videoInfo, volume);
  }

  // ---- Factory: create from a search string (like Python's default_search:'auto') ----
  /**
   * @param {string} query   - search term
   * @param {object} [opts]
   * @returns {Promise<YTDLSource>}
   */
  static async fromSearch(query, opts = {}) {
    // ytdl-core doesn't natively search; use a thin wrapper
    const ytSearch = require('yt-search');
    const results = await ytSearch(query);
    const firstVideo = results?.videos?.[0];
    if (!firstVideo) throw new Error(`No results for: ${query}`);
    return YTDLSource.fromUrl(firstVideo.url, opts);
  }

  // ---- Smart factory: URL or search ----
  static async create(queryOrUrl, opts = {}) {
    const isUrl = ytdl.validateURL(queryOrUrl);
    if (isUrl) {
      return YTDLSource.fromUrl(queryOrUrl, opts);
    }
    return YTDLSource.fromSearch(queryOrUrl, opts);
  }
}

// ============================================================
// Exports
// ============================================================
module.exports = {
  YTDLSource,
  ytdlOptions,
  ffmpegOptions,
};

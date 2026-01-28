import "./Videos.css";

const videos = [
  {
    id: 1,
    title: "INSANE FREE FIRE CLUTCH 😱",
    videoId: "VIDEO_ID_1",
  },
  {
    id: 2,
    title: "1v4 RUSH GAMEPLAY 🔥",
    videoId: "VIDEO_ID_2",
  },
  {
    id: 3,
    title: "HEADSHOT ONLY CHALLENGE 🎯",
    videoId: "VIDEO_ID_3",
  },
  {
    id: 4,
    title: "RANK PUSH MOMENTS ⚡",
    videoId: "VIDEO_ID_4",
  },
];

const Videos = () => {
  return (
    <section className="videos-wrapper">
      <h2 className="videos-title">🔥 Latest Videos</h2>

      <div className="videos-row">
        {videos.map((video) => (
          <a
            key={video.id}
            href={`https://www.youtube.com/watch?v=${video.videoId}`}
            target="_blank"
            rel="noreferrer"
            className="video-card"
          >
            <div className="thumb-box">
              <img
                src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                alt={video.title}
              />
              <div className="play-overlay">▶</div>
            </div>

            <p className="video-title">{video.title}</p>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Videos;

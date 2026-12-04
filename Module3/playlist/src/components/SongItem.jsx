function SongItem(title,artist,image,id) {
  return (
    <div>
        <div style={{
            display:"flex",
            alignItem:"center",
            border:"1px solod black",
            padding:"10px",
            borderRadius:"6px",
            marginBottom : "10px",
            gap:"20px"
        }}>

        </div>
        <p>{id}</p>
      <img src={image} alt="Music"  />
      <b>{title}</b>
      <p>{artist}</p>
    </div>
  )
}

export default SongItem;

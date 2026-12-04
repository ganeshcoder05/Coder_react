
function MyArray(props) {
    console.log(props);
    
  return (
    <div>
      <h1>This my array Component</h1>
    <button>{props.caption}</button>
    </div>
  )
}

export default MyArray

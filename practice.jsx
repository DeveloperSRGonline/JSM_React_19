import { useEffect, useState } from "react";


function Card({ title }) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(0)

  // this will run only when liked state change
  useEffect(() => {
    console.log(`${title} has been liked : ${liked}`)
  },[liked])

  // this will run only once the card render
  // useEffect(() => {
  //   console.log('card rendered')
  // },[])

  return (
    <div className="card" onClick={() => setCount((prev) => prev + 1)}>
      <h2>{title} - {count || null}</h2>

      <button onClick={() => setLiked(!liked)}>
        {liked ? '🤍' : '❤️'}
      </button>
    </div>
  );
}

const App = () => {
  return (
    <div className="card-container">
      <Card
        title="Star Wars"
        rating={3}
        isCool={true}
        actors={[{ name: "Actors" }]}
      />
      <Card title="Avatar" />
      <Card title="The Lion King" />
    </div>
  );
};

export default App;

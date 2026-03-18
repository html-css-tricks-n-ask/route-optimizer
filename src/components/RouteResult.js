// RouteResult.js
const RouteResult = ({ route }) => {
  return (
    <div>
      <h3>Optimized Route</h3>
      {route.map((loc, index) => (
        <p key={index}>
          {index + 1}. {loc.name} ({loc.x}, {loc.y})
        </p>
      ))}
    </div>
  );
};

export default RouteResult;
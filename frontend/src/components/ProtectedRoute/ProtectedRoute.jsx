import { Redirect, Route } from "react-router-dom";

// Ruta protegida: si el usuario no está autorizado, lo manda a /signin.
function ProtectedRoute({ loggedIn, children, ...routeProps }) {
  return (
    <Route {...routeProps}>
      {loggedIn ? children : <Redirect to="/signin" />}
    </Route>
  );
}

export default ProtectedRoute;

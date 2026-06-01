import ArtistProfilePage from "../artist";
import withAuth from "../../hocs/withAuth";

const MePage = () => <ArtistProfilePage mode="me" />;

const AuthenticatedMePage = withAuth(MePage);

export default AuthenticatedMePage;

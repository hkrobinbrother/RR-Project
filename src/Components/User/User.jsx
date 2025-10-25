import { useParams } from "react-router";

const User = () => {
    const {userId} = useParams()
    return (
        <div className="flex items-center justify-center p-4 bg-gray-400 text-white text-3xl">
            user : {userId} 
        </div>
    );
};

export default User;
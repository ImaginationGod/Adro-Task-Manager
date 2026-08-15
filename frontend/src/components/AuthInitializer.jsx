import {
    useEffect,
    useState
} from "react";

import {
    useDispatch
} from "react-redux";

import {
    getCurrentUser
} from "../services/authService";

import {
    setCredentials,
    logout
} from "../redux/authSlice";


const AuthInitializer = ({
    children
}) => {

    const dispatch = useDispatch();

    const [
        checkingAuth,
        setCheckingAuth
    ] = useState(true);


    useEffect(() => {

        const checkAuthentication =
            async () => {

                try {

                    const response =
                        await getCurrentUser();

                    if (
                        response.success &&
                        response.user
                    ) {

                        dispatch(
                            setCredentials(
                                response.user
                            )
                        );

                    } else {

                        dispatch(logout());

                    }

                } catch (error) {

                    dispatch(logout());

                } finally {

                    setCheckingAuth(false);

                }
            };


        checkAuthentication();

    }, [dispatch]);


    if (checkingAuth) {

        return (
            <div
                className="
                    min-h-screen
                    flex
                    items-center
                    justify-center
                    bg-slate-50
                    dark:bg-slate-950
                    transition-colors
                "
            >

                <div className="text-center">

                    <div
                        className="
                            w-8
                            h-8
                            border-4
                            border-indigo-200
                            dark:border-indigo-950
                            border-t-indigo-600
                            dark:border-t-indigo-400
                            rounded-full
                            animate-spin
                            mx-auto
                        "
                    />

                    <p
                        className="
                            mt-3
                            text-sm
                            text-slate-500
                            dark:text-slate-400
                        "
                    >
                        Loading...
                    </p>

                </div>

            </div>
        );
    }


    return children;
};

export default AuthInitializer;
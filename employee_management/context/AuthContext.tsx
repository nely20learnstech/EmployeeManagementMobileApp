import { getMe, login as apiLogin, logout as apiLogout } from "@/services/api/auth";
import { createContext, useContext, useEffect, useState, type FC, type ReactNode } from "react";
import { DeviceEventEmitter } from "react-native";
import { NativeEventEmitter, NativeModules } from 'react-native';


type User = {
    id: number; 
    username: string;
    email: string;
    is_staff: boolean;
    is_superuser: boolean;
    role?: "admin" | "staff" | "user";
    employee_id?: string;
    employee_photo?: string;

}

type AuthCtx = {
    user: User | null;
    loading: boolean;
    login: (u: string, p: string) => Promise<User>;
    logout: () => void;
}

const AuthContext = createContext<AuthCtx>({
    user: null,
    loading: true,
    login: async () => {throw new Error("AuthProvider not mounted");},
    logout: () => {},
})

export const AuthProvider: FC<{children: ReactNode}> = ({
  children  
}) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true); 

    const { MyNativeModule } = NativeModules;

    const eventEmitter = new NativeEventEmitter(MyNativeModule);

    useEffect(() => {
        (async () => {
            try {
                const me = await getMe();
                let role: "admin" | "staff" | "user" = "user";

                if (me.is_superuser) role = "admin";
                else if (me.is_staff) role = "staff";
                setUser({...me, role});
            }catch {
                setUser(null)
            }finally {
                setLoading(false)
            }
        })();
    }, [])

    const login = async (user: string, password: string) => {
        await apiLogin(user, password);
        const me = await getMe();
        setUser(me);
        return me;
    }

    const logout = async () => {
        await apiLogout();
        setUser(null);
    }

    useEffect(() => {
        const handleLogout = () => logout();
        const subscription = eventEmitter.addListener("logout", handleLogout);
        return () => subscription.remove();
      }, []);
      


    return (
        <AuthContext.Provider value={{user, loading, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Notification {
    message: string;
    type: 'success' | 'error' | 'info';
    id: number;
}

interface NotificationContextType {
    showNotification: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
        const id = Date.now();
        setNotifications((prev) => [...prev, { message, type, id }]);
        setTimeout(() => {
            setNotifications((prev) => prev.filter((n) => n.id !== id));
        }, 3000);
    };

    return (
        <NotificationContext.Provider value={{ showNotification }}>
            {children}
            <div className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-2">
                {notifications.map((n) => (
                    <div
                        key={n.id}
                        className={`px-6 py-3 rounded-lg shadow-lg text-white transform transition-all duration-300 animate-slide-in ${n.type === 'success' ? 'bg-green-600' :
                                n.type === 'error' ? 'bg-red-600' : 'bg-blue-600'
                            }`}
                    >
                        {n.message}
                    </div>
                ))}
            </div>
        </NotificationContext.Provider>
    );
};

export const useNotification = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotification must be used within a NotificationProvider');
    }
    return context;
};

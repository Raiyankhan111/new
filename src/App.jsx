import React from 'react';
import Layout from './components/Layout';
import ISSTracker from './components/iss/ISSTracker';
import NewsDashboard from './components/news/NewsDashboard';
import ChatbotWidget from './chatbot/ChatbotWidget';
import { ThemeProvider } from './context/ThemeContext';
import { useISSData } from './hooks/useISSData';
import { useNewsData } from './hooks/useNewsData';
import { useChatbot } from './hooks/useChatbot';

function App() {
  const issData = useISSData();
  const newsData = useNewsData();
  const chatData = useChatbot(issData, newsData);

  return (
    <ThemeProvider>
      <Layout>
        <div className="space-y-12 pb-20">
          {/* Header section can be added here if needed */}
          
          {/* ISS Tracker Section */}
          <section id="iss-tracker">
            <ISSTracker issData={issData} />
          </section>

          {/* Divider */}
          <div className="w-full h-px bg-gray-200 dark:bg-gray-800" />

          {/* News Dashboard Section */}
          <section id="news-dashboard">
            <NewsDashboard newsData={newsData} />
          </section>
        </div>

        {/* Floating Chatbot Widget */}
        <ChatbotWidget chatData={chatData} />
      </Layout>
    </ThemeProvider>
  );
}

export default App;

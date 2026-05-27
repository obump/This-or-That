import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Account from './pages/Account.jsx';
import DebateRoom from './pages/DebateRoom.jsx';
import Home from './pages/Home.jsx';
import MyVotes from './pages/MyVotes.jsx';
import TopicList from './pages/TopicList.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/topics" element={<TopicList />} />
        <Route path="/debate/:topicId" element={<DebateRoom />} />
        <Route path="/my-votes" element={<MyVotes />} />
        <Route path="/account" element={<Account />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

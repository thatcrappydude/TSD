import List from './pages/List.js';
import ChallengeList from './pages/ChallengeList.js';
import SpamList from './pages/SpamList.js';
import Leaderboard from './pages/Leaderboard.js';
import Roulette from './pages/Roulette.js';

export default [
    { path: '/', component: List },
    { path: '/challenge', component: ChallengeList },
    { path: '/spam', component: SpamList },
    { path: '/leaderboard', component: Leaderboard },
    { path: '/roulette', component: Roulette },
];

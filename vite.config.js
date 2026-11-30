import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function leetcodeDevProxy() {
  return {
    name: 'leetcode-dev-proxy',
    configureServer(server) {
      server.middlewares.use('/api/leetcode', async (req, res) => {
        try {
          const url = new URL(req.url || '', 'http://localhost');
          const username = url.searchParams.get('username') || 'krishan_gupta';
          const upstream = await fetch('https://leetcode.com/graphql', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Referer: 'https://leetcode.com',
            },
            body: JSON.stringify({
              query:
                'query userProfileCalendar($username: String!, $year: Int) { matchedUser(username: $username) { userCalendar(year: $year) { submissionCalendar } } }',
              variables: { username },
            }),
          });
          const data = await upstream.json();
          const submissionCalendar =
            data?.data?.matchedUser?.userCalendar?.submissionCalendar || '{}';
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ submissionCalendar }));
        } catch (err) {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err?.message || 'LeetCode proxy error' }));
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), leetcodeDevProxy()],
})

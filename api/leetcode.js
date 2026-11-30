export default async function handler(req, res) {
  const username = (req.query?.username || 'krishan_gupta').toString().trim();

  try {
    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Referer': 'https://leetcode.com',
      },
      body: JSON.stringify({
        query:
          'query userProfileCalendar($username: String!, $year: Int) { matchedUser(username: $username) { userCalendar(year: $year) { submissionCalendar } } }',
        variables: { username },
      }),
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: 'LeetCode upstream error' });
    }

    const json = await response.json();
    const submissionCalendar = json?.data?.matchedUser?.userCalendar?.submissionCalendar || '{}';

    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json({ submissionCalendar });
  } catch (err) {
    return res.status(502).json({ error: err?.message || 'Failed to fetch LeetCode calendar' });
  }
}

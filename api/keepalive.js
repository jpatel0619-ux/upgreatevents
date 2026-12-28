// Runs once a day (see vercel.json) so the free Supabase project stays active.
// Reads one row through the public key; row-level security means it returns no data.
const URL = 'https://pogdstpqwvopmhwzypmq.supabase.co/rest/v1/layouts?select=id&limit=1';
const KEY = 'sb_publishable_wKKP_bDWgqHeCan_APX1YA_LM2G3uvV'; // public key, same one the app ships

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  let status = 0;
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(URL, { headers: { apikey: KEY }, signal: AbortSignal.timeout(2500) });
      status = r.status;
      if (r.ok) return res.status(200).json({ ok: true });
    } catch (e) { status = 0; }
  }
  console.error('keepalive failed, last status', status);
  return res.status(503).json({ ok: false });
};

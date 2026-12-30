const db = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_KEY);
const $ = (id) => document.getElementById(id);
const el = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });

// يحوّل زر Log in إلى Log out إذا كان المستخدم مسجّلاً
db.auth.getSession().then(({ data }) => {
  const link = $("auth");
  if (!link || !data.session) return;
  link.textContent = "Log out";
  link.onclick = async (e) => {
    e.preventDefault();
    await db.auth.signOut();
    location.reload();
  };
});

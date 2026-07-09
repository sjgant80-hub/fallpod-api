// fallpod-api · Express HTTP wrapper around fallpod-sdk · MIT · AI-Native Solutions
import express from 'express';

const app = express();
app.use(express.json({ limit: '10mb' }));

app.get('/health', (_req, res) => res.json({ ok: true, tool: 'fallpod', version: '1.0.0' }));

app.post('/toast', async (req, res) => {
  try {
    const { toast } = await import('@ai-native-solutions/fallpod-sdk');
    const out = typeof toast === 'function' ? await toast(req.body) : { error: 'toast not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/buildTreeData', async (req, res) => {
  try {
    const { buildTreeData } = await import('@ai-native-solutions/fallpod-sdk');
    const out = typeof buildTreeData === 'function' ? await buildTreeData(req.body) : { error: 'buildTreeData not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/renderTreeNode', async (req, res) => {
  try {
    const { renderTreeNode } = await import('@ai-native-solutions/fallpod-sdk');
    const out = typeof renderTreeNode === 'function' ? await renderTreeNode(req.body) : { error: 'renderTreeNode not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/renderTree', async (req, res) => {
  try {
    const { renderTree } = await import('@ai-native-solutions/fallpod-sdk');
    const out = typeof renderTree === 'function' ? await renderTree(req.body) : { error: 'renderTree not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/renderViewer', async (req, res) => {
  try {
    const { renderViewer } = await import('@ai-native-solutions/fallpod-sdk');
    const out = typeof renderViewer === 'function' ? await renderViewer(req.body) : { error: 'renderViewer not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/escapeHtml', async (req, res) => {
  try {
    const { escapeHtml } = await import('@ai-native-solutions/fallpod-sdk');
    const out = typeof escapeHtml === 'function' ? await escapeHtml(req.body) : { error: 'escapeHtml not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('fallpod-api listening on :' + PORT));

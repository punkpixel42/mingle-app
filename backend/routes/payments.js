import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { supabase } from '../lib/supabase.js';
import { verifyToken } from '../middleware/auth.js';

const router = Router();

router.post('/initiate', verifyToken, async (req, res) => {
  const { method, phone } = req.body;
  if (!method) return res.status(400).json({ error: 'Payment method is required' });
  const validMethods = ['mpesa', 'airtel', 'card', 'pesapal'];
  if (!validMethods.includes(method)) return res.status(400).json({ error: 'Invalid payment method' });

  const { data: existing } = await supabase.from('payments').select('id').eq('user_id', req.userId).eq('status', 'completed').single();
  if (existing) return res.status(409).json({ error: 'Already paid' });

  const id = uuidv4();
  const receipt = method === 'mpesa' ? `MPE${Date.now()}` : method === 'airtel' ? `AIR${Date.now()}` : `CRD${Date.now()}`;

  const { error: paymentErr } = await supabase.from('payments').insert({
    id, user_id: req.userId, method, amount: 100, phone: phone || null, status: 'completed', mpesa_receipt: receipt
  });
  if (paymentErr) return res.status(500).json({ error: paymentErr.message });

  const { error: txErr } = await supabase.from('transactions').insert({
    id: uuidv4(), user_id: req.userId, type: 'payment', amount: -100, description: 'Membership fee payment', reference: receipt
  });
  if (txErr) return res.status(500).json({ error: txErr.message });

  res.json({ success: true, paymentId: id, receipt, message: 'Payment successful!' });
});

router.get('/status', verifyToken, async (req, res) => {
  const { data: payment } = await supabase.from('payments').select('*').eq('user_id', req.userId).eq('status', 'completed').order('created_at', { ascending: false }).limit(1);
  res.json({ paid: !!payment, payment });
});

export default router;

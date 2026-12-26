/**
 * Minimal API gateway scaffold. Live GST calls are intentionally disabled until
 * an authorised IRP/GSP provider contract, API spec and credentials are configured.
 */
require('dotenv').config();
const express=require('express');const cors=require('cors');
const app=express();app.use(cors({origin:process.env.FRONTEND_ORIGIN||true}));app.use(express.json({limit:'2mb'}));
app.get('/health',(req,res)=>res.json({ok:true,service:'gst-smart-invoice-api',mode:process.env.APP_MODE||'sandbox'}));
app.get('/api/config',(req,res)=>res.json({mode:process.env.APP_MODE||'sandbox',liveIntegrationConfigured:Boolean(process.env.GST_PROVIDER_BASE_URL&&process.env.GST_PROVIDER_CLIENT_ID&&process.env.GST_PROVIDER_CLIENT_SECRET)}));
app.post('/api/gst/validate',(req,res)=>{const {gstin}=req.body||{};const valid=typeof gstin==='string'&&/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(gstin.toUpperCase());res.json({valid,formatOnly:true,note:'Format validation only. Verify registration status through an authorised GST service.'})});
app.post('/api/irp/generate-irn',(req,res)=>{if(process.env.APP_MODE!=='live')return res.status(409).json({error:'Sandbox adapter not connected',message:'No government submission was made. Configure an authorised provider sandbox adapter.'});return res.status(501).json({error:'Provider adapter required',message:'Implement the provider-specific authenticated API call after reviewing its current contract and schema.'})});
app.post('/api/ewaybill/generate',(req,res)=>{if(process.env.APP_MODE!=='live')return res.status(409).json({error:'Sandbox adapter not connected',message:'No government submission was made. Configure an authorised provider sandbox adapter.'});return res.status(501).json({error:'Provider adapter required',message:'Implement the provider-specific authenticated API call after reviewing its current contract and schema.'})});
const port=process.env.PORT||4000;app.listen(port,()=>console.log(`GST Smart Invoice API listening on ${port}`));

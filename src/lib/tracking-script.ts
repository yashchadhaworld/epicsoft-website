/**
 * Inline bootstrap that runs before anything else on public pages:
 *  1. Sets Google Consent Mode v2 defaults (denied unless configured otherwise).
 *  2. Re-applies a visitor's saved choice from the consent cookie.
 *  3. Loads Google Tag Manager, or gtag.js directly when only GA4 / Google Ads IDs are set.
 * Skipped entirely under /admin so staff activity and lead data are never measured.
 */
export interface TrackingConfig {
  gtmId: string;
  ga4Id: string;
  adsId: string;
  labels: Record<string, string>;
  consentDefault: "denied" | "granted";
}

export function hasTracking(config: TrackingConfig): boolean {
  return Boolean(config.gtmId || config.ga4Id || config.adsId);
}

export function trackingBootstrap(config: TrackingConfig): string {
  const safe = JSON.stringify({
    gtmId: /^GTM-[A-Z0-9]+$/i.test(config.gtmId) ? config.gtmId : "",
    ga4Id: /^G-[A-Z0-9]+$/i.test(config.ga4Id) ? config.ga4Id : "",
    adsId: /^AW-\d+$/i.test(config.adsId) ? config.adsId : "",
    labels: config.labels,
    consentDefault: config.consentDefault,
  }).replace(/</g, "\\u003c");

  return `(function(){var c=${safe};
if(location.pathname.indexOf('/admin')===0)return;
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
var d=c.consentDefault==='granted'?'granted':'denied';
gtag('consent','default',{ad_storage:d,ad_user_data:d,ad_personalization:d,analytics_storage:d,functionality_storage:d,personalization_storage:d,security_storage:'granted',wait_for_update:500});
gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',true);
try{var m=document.cookie.match(/(?:^|; )epicsoft_consent=([^;]+)/);if(m){var s=JSON.parse(decodeURIComponent(m[1]));var g=function(v){return v?'granted':'denied'};gtag('consent','update',{analytics_storage:g(s.a),ad_storage:g(s.m),ad_user_data:g(s.m),ad_personalization:g(s.m),functionality_storage:g(s.f),personalization_storage:g(s.f)});}}catch(e){}
var mode='none';
if(c.gtmId){mode='gtm';dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var j=document.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+encodeURIComponent(c.gtmId);document.head.appendChild(j);}
else if(c.ga4Id||c.adsId){mode='gtag';var t=document.createElement('script');t.async=true;t.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(c.ga4Id||c.adsId);document.head.appendChild(t);gtag('js',new Date());if(c.ga4Id)gtag('config',c.ga4Id);if(c.adsId)gtag('config',c.adsId);}
window.__epicsoftTracking={mode:mode,adsId:c.adsId,labels:c.labels};})();`;
}

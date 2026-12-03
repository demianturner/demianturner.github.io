// Site-wide analytics (PostHog). Included from _includes/custom-head.html,
// the MinkNote layouts and the static app pages; edit settings here only.
!function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}p||((p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",p.onerror=function(){p=null},(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r));var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="Hh Wh Vh Gh Zh Xh init Rd Pd Cd Md Dd Oc Ad Nd Sd Ud Wd Vd Gd Jd Qd capture Ya getExtension Od Rr Id Ed calculateEventProperties Xd tv register register_once register_for_session unregister unregister_for_session nv $d iv getFeatureFlag getFeatureFlagPayload getFeatureFlagResult getAllFeatureFlags isFeatureEnabled reloadFeatureFlags updateFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys onActiveMatchingSurveysChanged renderSurvey displaySurvey cancelPendingSurvey canRenderSurvey canRenderSurveyAsync sv identify setPersonProperties unsetPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset rv shutdown setIdentity clearIdentity get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException addExceptionStep captureLog startExceptionAutocapture stopExceptionAutocapture loadToolbar get_property getSessionProperty Kd Bd createPersonProfile setInternalOrTestUser Yd rd nd opt_in_capturing opt_out_capturing sd has_opted_in_capturing has_opted_out_capturing get_explicit_consent_status is_capturing clear_opt_in_out_capturing jd debug Fc Ds getPageViewId captureTraceFeedback captureTraceMetric".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

posthog.init('phc_y5SP8m8ezxQ4UDiAGYA9XAYdAXVr2gGi9dc35f2QYxS8', {
  api_host: 'https://eu.i.posthog.com',
  defaults: '2026-08-30',
  person_profiles: 'identified_only', // or 'always' to create profiles for anonymous users as well
});

// Exclude your own browsers: visit any page with ?posthog=off once per browser/device
// (saved in that browser's storage until site data is cleared). ?posthog=on undoes it.
(function () {
  var setting = new URLSearchParams(location.search).get('posthog');
  if (setting === 'off') posthog.opt_out_capturing();
  if (setting === 'on') posthog.opt_in_capturing();
})();

// Custom events. Listeners sit on the document, so they cover every page that
// loads this file and links/FAQs added later.

// App Store link clicks -> `app_store_click` with the app's App Store slug.
document.addEventListener('click', function (e) {
  var link = e.target.closest && e.target.closest('a[href*="apps.apple.com"]');
  if (!link) return;
  var match = link.href.match(/\/app\/([^/?#]+)/);
  posthog.capture('app_store_click', {
    app: match ? match[1] : null,
    link_url: link.href,
    link_text: (link.textContent.trim() || (link.querySelector('img[alt]') || {}).alt || '').trim().slice(0, 100),
  });
});

// FAQ opens -> `faq_opened` with the question text.
function captureFaqOpened(question) {
  posthog.capture('faq_opened', { question: question.trim().replace(/\s+/g, ' ').slice(0, 200) });
}

// MinkNote: <details class="faq-item"><summary>. `toggle` doesn't bubble, so listen in the capture phase.
document.addEventListener('toggle', function (e) {
  var item = e.target;
  if (!item.matches || !item.matches('details.faq-item') || !item.open) return;
  var summary = item.querySelector('summary');
  if (summary) captureFaqOpened(summary.textContent);
}, true);

// WhichBin: <button class="faq-question"> toggling a hidden .faq-answer. The page's own
// handler runs first, so a visible answer here means the question was just opened.
document.addEventListener('click', function (e) {
  var button = e.target.closest && e.target.closest('button.faq-question');
  if (!button) return;
  var answer = button.parentElement && button.parentElement.querySelector('.faq-answer');
  if (answer && !answer.classList.contains('hidden')) {
    var label = button.querySelector('span');
    captureFaqOpened((label || button).textContent);
  }
});

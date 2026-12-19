(async () => {
  const box = document.getElementById('boot-loading');
  const marker = document.baseURI + ':isolation-reload';
  const load = src => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error('资源加载失败 · ' + src));
    document.body.appendChild(script);
  });
  try {
    if (!navigator.serviceWorker) throw Error('请使用支持 Service Worker 的现代浏览器并允许本站存储数据。');
    const reg = await navigator.serviceWorker.register('flutter_service_worker.js', {scope:'./', updateViaCache:'none'});
    if (!self.crossOriginIsolated) {
      if (sessionStorage.getItem(marker)) throw Error('浏览器未能启用跨源隔离，请检查网站权限后重试。');
      box.querySelector('p').textContent = '正在启用本机计算环境，首次打开将自动刷新一次。';
      const worker = reg.installing || reg.waiting || reg.active;
      await new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(Error('本机计算环境启动超时。')), 30000);
        function check() {
          if (worker.state === 'activated' && navigator.serviceWorker.controller) {
            clearTimeout(timer);
            resolve();
          }
        }
        worker.addEventListener('statechange', check);
        navigator.serviceWorker.addEventListener('controllerchange', check);
        check();
      });
      sessionStorage.setItem(marker, '1');
      location.reload();
      return;
    }
    sessionStorage.removeItem(marker);
    await Promise.all([load('roi-tools.js'), load('gee-client.js')]);
    await load('flutter_bootstrap.js');
  } catch (err) {
    box.querySelector('.boot-orbit').remove();
    box.querySelector('p').textContent = err.message;
    const retry = document.createElement('a');
    retry.textContent = '重新加载';
    retry.href = location.href;
    retry.style.color = '#a5eee0';
    retry.onclick = () => sessionStorage.removeItem(marker);
    box.lastElementChild.replaceChildren(retry);
  }
})();

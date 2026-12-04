/*
 * [useArticleLink.js]
 * --------------------------------------------------------------------------------
 * This software is licensed under the MIT License.
 * However, any distribution or modification must retain this copyright notice.
 * See LICENSE for full terms.
 * --------------------------------------------------------------------------------
 * author: "Jiu Liu"
 * author_contact: "QQ: 3209174373, GitHub: https://github.com/DCSCDF"
 * license: "MIT"
 * license_exception: "Mandatory attribution retention"
 * UpdateTime: 2026/12/4
 *
 */

import {onMounted, ref} from 'vue';
import {message} from 'ant-design-vue';
import {publicConfigApi} from '../api/system/publicConfigApi.js';

/**
 * 前台文章地址（site.goarticle_url）：加载配置并拼接文章详情链接
 * @returns {Object} 返回包含文章跳转方法的对象
 * @returns {import('vue').Ref<string>} returns.articleBaseUrl - 前台文章地址响应式引用
 * @returns {Function} returns.loadArticleBaseUrl - 重新加载前台文章地址
 * @returns {Function} returns.openArticle - 在新窗口打开「前台文章地址 + 文章ID」
 */
export function useArticleLink() {
	const articleBaseUrl = ref('');

	/**
	 * 加载前台文章地址配置
	 */
	const loadArticleBaseUrl = async () => {
		try {
			const res = await publicConfigApi.getConfig({keys: ['site.goarticle_url']});
			const config = res?.data?.find(item => item.configKey === 'site.goarticle_url');
			articleBaseUrl.value = (config?.configValue || '').trim();
		} catch (e) {
			console.error('获取前台文章地址失败:', e);
			articleBaseUrl.value = '';
		}
	};

	/**
	 * 打开文章详情页
	 * @param {number|string} articleId - 文章ID
	 */
	const openArticle = (articleId) => {
		if (articleId === null || articleId === undefined || articleId === '') {
			return;
		}
		if (!articleBaseUrl.value) {
			message.warning('请先在站点配置中填写前台文章地址');
			return;
		}
		const url = `${articleBaseUrl.value.replace(/\/+$/, '')}/${articleId}`;
		window.open(url, '_blank', 'noopener');
	};

	onMounted(loadArticleBaseUrl);

	return {articleBaseUrl, loadArticleBaseUrl, openArticle};
}

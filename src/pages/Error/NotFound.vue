<template>
	<div class="flex justify-center items-center min-h-screen bg-white">
		<a-result
			status="404"
			title="404"
			sub-title="抱歉，您访问的页面不存在。"
		>
			<template #extra>
				<a-button type="primary" @click="goHome">
					返回首页
				</a-button>
			</template>
		</a-result>
	</div>
</template>

<script setup>
import {useRouter} from 'vue-router';

const router = useRouter();

const goHome = () => {
	router.push('/user/dashboard');
};
</script>

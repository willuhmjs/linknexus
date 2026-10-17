<script lang="ts">
	import type { PageData } from './$types';
	import User from '$lib/Components/User.svelte';
	import ProfileCard from '$lib/site/ProfileCard.svelte';
	import lighten from '$lib/lighten';
	import { themeById } from '$lib/themes';
	export let data: PageData;
</script>

<svelte:head>
	{#if data.demoUser}
		<title>{data.demoUser.name} (@{data.demoUser.username}) · LinkNexus</title>
		<meta
			name="description"
			content="{data.demoUser.bio} — a LinkNexus demo profile rendered from mock data."
		/>
		<meta property="og:title" content={data.demoUser.name} />
		<meta property="og:description" content={data.demoUser.bio} />
	{/if}
</svelte:head>

{#if data.demoUser}
	<ProfileCard user={data.demoUser} theme={themeById(data.themeId)} />
{:else if data.user}
	<div
		class="container"
		style="--bg-color: {data.user.theme.background.type == '1'
			? `linear-gradient(0deg, ${lighten(data.user.theme.background.color, 30)} 0%, ${
					data.user.theme.background.color
			  } 100%);`
			: `${data.user.theme.background.color};`}"
	>
		<User user={data.user} />
	</div>
{/if}

<style>
	.container {
		min-height: 100vh;
		padding: 3rem;
		background: var(--bg-color, #f5f5fa);
	}
</style>

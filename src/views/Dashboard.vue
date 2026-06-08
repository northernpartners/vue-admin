<template>
  <div>
    <h1 class="text-2xl font-bold mb-6">Dashboard</h1>
    <div class="stats stats-vertical md:stats-horizontal w-full shadow">
      <div class="stat">
        <div class="stat-figure text-primary">
          <span class="icon-[tabler--users] size-8"></span>
        </div>
        <div class="stat-title">Total Users</div>
        <div class="stat-value text-primary">1,234</div>
        <div class="stat-desc">21% more than last month</div>
      </div>
      <div class="stat">
        <div class="stat-figure text-success">
          <span class="icon-[tabler--activity] size-8"></span>
        </div>
        <div class="stat-title">Active Sessions</div>
        <div class="stat-value text-success">56</div>
        <div class="stat-desc">↗︎ 12 (27%)</div>
      </div>
      <div class="stat">
        <div class="stat-figure text-info">
          <span class="icon-[tabler--currency-dollar] size-8"></span>
        </div>
        <div class="stat-title">Revenue</div>
        <div class="stat-value text-info">$12,345</div>
        <div class="stat-desc">↗︎ $1,200 (10.8%)</div>
      </div>
    </div>
  </div>
</template>

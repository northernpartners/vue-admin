<script setup>
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-6">Dashboard</h1>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card>
        <CardHeader class="pb-2">
          <CardDescription>Total Users</CardDescription>
          <CardTitle class="text-3xl text-primary">1,234</CardTitle>
        </CardHeader>
        <CardContent>
          <p class="text-xs text-muted-foreground">21% more than last month</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader class="pb-2">
          <CardDescription>Active Sessions</CardDescription>
          <CardTitle class="text-3xl text-green-600">56</CardTitle>
        </CardHeader>
        <CardContent>
          <p class="text-xs text-muted-foreground">↗︎ 12 (27%)</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader class="pb-2">
          <CardDescription>Revenue</CardDescription>
          <CardTitle class="text-3xl text-cyan-600">$12,345</CardTitle>
        </CardHeader>
        <CardContent>
          <p class="text-xs text-muted-foreground">↗︎ $1,200 (10.8%)</p>
        </CardContent>
      </Card>
    </div>
  </div>
</template>

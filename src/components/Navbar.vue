<script setup>
</script>

<template>
  <nav class="navbar bg-base-100 border-b border-base-content/25 sticky top-0 z-10">
    <!-- Mobile menu toggle -->
    <button 
      type="button" 
      class="btn btn-text btn-square sm:hidden me-2" 
      aria-haspopup="dialog" 
      aria-expanded="false" 
      aria-controls="main-sidebar" 
      data-overlay="#main-sidebar"
    >
      <span class="icon-[tabler--menu-2] size-5"></span>
    </button>
    
    <!-- Logo -->
    <div class="flex flex-1 items-center">
      <a class="link text-base-content link-neutral text-xl font-semibold no-underline" href="#">
        Admin Panel
      </a>
    </div>
    
    <!-- Right side -->
    <div class="navbar-end flex items-center gap-4">
      <!-- Notifications dropdown -->
      <div class="dropdown relative inline-flex [--auto-close:inside] [--offset:8] [--placement:bottom-end]">
        <button 
          id="dropdown-notifications" 
          type="button" 
          class="dropdown-toggle btn btn-text btn-circle dropdown-open:bg-base-content/10 size-10" 
          aria-haspopup="menu" 
          aria-expanded="false" 
          aria-label="Notifications"
        >
          <div class="indicator">
            <span class="indicator-item bg-error size-2 rounded-full"></span>
            <span class="icon-[tabler--bell] text-base-content size-5"></span>
          </div>
        </button>
        <div class="dropdown-menu dropdown-open:opacity-100 hidden min-w-72" role="menu" aria-orientation="vertical" aria-labelledby="dropdown-notifications">
          <div class="dropdown-header justify-center">
            <h6 class="text-base-content text-base">Notifications</h6>
          </div>
          <div class="overflow-y-auto text-base-content/80 max-h-56">
            <div class="dropdown-item">
              <div class="avatar">
                <div class="w-10 rounded-full">
                  <img src="https://i.pravatar.cc/150?u=notification1" alt="avatar" />
                </div>
              </div>
              <div class="flex-1">
                <h6 class="truncate text-sm font-medium">New user registered</h6>
                <small class="text-base-content/50">2 minutes ago</small>
              </div>
            </div>
            <div class="dropdown-item">
              <div class="avatar">
                <div class="w-10 rounded-full">
                  <img src="https://i.pravatar.cc/150?u=notification2" alt="avatar" />
                </div>
              </div>
              <div class="flex-1">
                <h6 class="truncate text-sm font-medium">Project updated</h6>
                <small class="text-base-content/50">1 hour ago</small>
              </div>
            </div>
          </div>
          <a href="#" class="dropdown-footer justify-center gap-1">
            <span class="icon-[tabler--eye] size-4"></span>
            View all
          </a>
        </div>
      </div>
      
      <!-- User dropdown -->
      <div class="dropdown relative inline-flex [--auto-close:inside] [--offset:8] [--placement:bottom-end]">
        <button 
          id="dropdown-user" 
          type="button" 
          class="dropdown-toggle flex items-center" 
          aria-haspopup="menu" 
          aria-expanded="false" 
          aria-label="User menu"
        >
          <div class="avatar">
            <div class="size-9 rounded-full">
              <img src="https://i.pravatar.cc/150?u=admin" alt="Admin" />
            </div>
          </div>
        </button>
        <ul class="dropdown-menu dropdown-open:opacity-100 hidden min-w-60" role="menu" aria-orientation="vertical" aria-labelledby="dropdown-user">
          <li class="dropdown-header gap-2">
            <div class="avatar">
              <div class="w-10 rounded-full">
                <img src="https://i.pravatar.cc/150?u=admin" alt="Admin" />
              </div>
            </div>
            <div>
              <h6 class="text-base-content text-base font-semibold">John Doe</h6>
              <small class="text-base-content/50">Admin</small>
            </div>
          </li>
          <li>
            <a class="dropdown-item" href="#">
              <span class="icon-[tabler--user]"></span>
              My Profile
            </a>
          </li>
          <li>
            <a class="dropdown-item" href="#">
              <span class="icon-[tabler--settings]"></span>
              Settings
            </a>
          </li>
          <li class="dropdown-footer gap-2">
            <a class="btn btn-error btn-soft btn-block" href="#">
              <span class="icon-[tabler--logout]"></span>
              Sign out
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

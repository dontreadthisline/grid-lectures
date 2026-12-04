# 《铺满地球》讲义 - 本地工作流
#
# 流程约定：改内容 → just preview 本地验收 → 通过后再 push 上线（CI 自动部署）

default:
    @just --list

# 安装依赖
install:
    npm install

# 开发模式（热更新，边改边看）
dev:
    npx astro dev --port 4322

# 构建并在本地预览（验收用，与线上产物完全一致）
preview:
    npm run build
    npx astro preview --port 4322

# 上线（本地验收通过后执行；推送后 GitHub Actions 自动部署）
deploy msg:
    git add -A
    git -c user.name=dontreadthisline -c user.email=dontreadthisline@users.noreply.github.com commit -m "{{msg}}"
    git push

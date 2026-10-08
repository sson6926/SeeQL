# Hướng dẫn Deploy SeeQL với Kubernetes

## 1. Chuẩn bị Secret
Tạo file `secret.yaml` từ file mẫu:
```bash
cp deploy/k8s/base/secret.example.yaml deploy/k8s/base/secret.yaml
```
Chỉnh sửa mật khẩu thực tế trong file `deploy/k8s/base/secret.yaml` (file này đã được cấu hình trong `.gitignore` để không bị commit lên Git).

## 2. Kiểm tra Manifests (Dry-run)
* Môi trường Dev:
  ```bash
  kubectl kustomize deploy/k8s/overlays/dev
  ```
* Môi trường Prod:
  ```bash
  kubectl kustomize deploy/k8s/overlays/prod
  ```

## 3. Triển khai (Deploy)
* Môi trường Dev:
  ```bash
  kubectl apply -k deploy/k8s/overlays/dev
  ```
* Môi trường Prod:
  ```bash
  kubectl apply -k deploy/k8s/overlays/prod
  ```


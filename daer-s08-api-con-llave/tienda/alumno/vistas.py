"""PARTES 2 y 3 - Las vistas (que rutas responden y como) y sus permisos (quien puede hacer que)."""

from django.db.models import Q
from django.shortcuts import get_object_or_404
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from tienda.models import Categoria, Pedido, Producto

from .serializers import (
    CategoriaSerializer,
    PedidoSerializer,
    ProductoSerializer,
)


class SoloPersonalEscribe(permissions.BasePermission):
    """Cualquiera puede leer; crear, cambiar o borrar, solo el personal de la tienda."""

    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)


class CategoriaLista(generics.ListCreateAPIView):
    queryset = Categoria.objects.all()
    serializer_class = CategoriaSerializer
    permission_classes = [SoloPersonalEscribe]


class CategoriaDetalle(generics.RetrieveUpdateDestroyAPIView):
    queryset = Categoria.objects.all()
    serializer_class = CategoriaSerializer
    permission_classes = [SoloPersonalEscribe]


class ProductoLista(generics.ListCreateAPIView):
    serializer_class = ProductoSerializer
    permission_classes = [SoloPersonalEscribe]

    def get_queryset(self):
        queryset = Producto.objects.select_related('categoria')

        categoria = self.request.query_params.get('categoria')
        if categoria:
            queryset = queryset.filter(categoria__nombre__iexact=categoria)

        texto = self.request.query_params.get('q')
        if texto:
            queryset = queryset.filter(
                Q(nombre__icontains=texto) | Q(descripcion__icontains=texto)
            )

        return queryset


class ProductoDetalle(generics.RetrieveUpdateDestroyAPIView):
    queryset = Producto.objects.select_related('categoria')
    serializer_class = ProductoSerializer
    permission_classes = [SoloPersonalEscribe]


class PedidoLista(generics.ListAPIView):
    queryset = Pedido.objects.select_related('cliente').prefetch_related(
        'lineas__producto'
    )
    serializer_class = PedidoSerializer
    permission_classes = [permissions.IsAuthenticated]


class PedidoDetalle(generics.RetrieveAPIView):
    queryset = Pedido.objects.select_related('cliente').prefetch_related(
        'lineas__producto'
    )
    serializer_class = PedidoSerializer
    permission_classes = [permissions.IsAuthenticated]


class AnularPedido(APIView):
    """Anula un pedido: 404 si no existe, 409 si ya estaba anulado. Solo el personal de la tienda."""

    permission_classes = [permissions.IsAdminUser]

    def post(self, request, pk):
        pedido = get_object_or_404(Pedido, pk=pk)

        if pedido.estado == Pedido.ANULADO:
            return Response(
                {'detail': 'El pedido ya estaba anulado.'},
                status=status.HTTP_409_CONFLICT,
            )

        pedido.estado = Pedido.ANULADO
        pedido.save()
        return Response(PedidoSerializer(pedido).data)